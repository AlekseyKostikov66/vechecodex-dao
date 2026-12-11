import { expect } from "chai";
import { ethers } from "hardhat";
import { VecheToken, GitcoinPassportVerifier } from "../typechain-types";
import { SignerWithAddress } from "@nomicfoundation/hardhat-ethers/signers";

describe("VecheToken", function () {
  let token: VecheToken;
  let verifier: GitcoinPassportVerifier;
  let owner: SignerWithAddress;
  let alice: SignerWithAddress;
  let bob: SignerWithAddress;

  // Увеличиваем таймаут, чтобы видеть реальную ошибку, а не просто "Timeout"
  this.timeout(60000);

  beforeEach(async function () {
    [owner, alice, bob] = await ethers.getSigners();

    try {
      // 1. Деплой верификатора
      const GitcoinVerifier = await ethers.getContractFactory("GitcoinPassportVerifier");
      verifier = await GitcoinVerifier.deploy();
      await verifier.waitForDeployment();

      // 2. Деплой токена
      // ВНИМАНИЕ: Если в вашем VecheToken.sol конструктор требует аргументы 
      // (например, name и symbol), их нужно добавить сюда: .deploy("Veche", "VECHE")
      const VecheTokenFactory = await ethers.getContractFactory("VecheToken");
      token = await VecheTokenFactory.deploy(); 
      await token.waitForDeployment();

    } catch (error) {
      console.error("❌ ОШИБКА ПРИ ДЕПЛОЕ В beforeEach:", error);
      throw error; // Это прервет тест и покажет реальную причину, а не таймаут
    }
  });

  describe("Регистрация", function () {
    it("Должен регистрировать участника", async function () {
      // Упрощенный вызов для теста. Если ваша функция register требует другие аргументы, поправьте их здесь.
      await token.connect(owner).register(alice.address, "0x");
      expect(await token.isMember(alice.address)).to.be.true;
    });

    it("Не должен регистрировать дважды", async function () {
      await token.connect(owner).register(bob.address, "0x");
      // Используем .to.be.reverted как более надежную проверку в новых версиях chai
      await expect(token.connect(owner).register(bob.address, "0x")).to.be.reverted;
    });
  });

  describe("Soulbound (непередаваемость)", function () {
    it("Не должен позволять передачу токена", async function () {
      await token.connect(owner).register(alice.address, "0x");
      const tokenId = await token.memberTokenId(alice.address);

      await expect(
        token.connect(alice).transferFrom(alice.address, bob.address, tokenId)
      ).to.be.reverted; // Проверка на откат транзакции
    });

    it("Должен возвращать true для soulbound()", async function () {
      // Убедитесь, что в контракте есть функция soulbound(), возвращающая bool
      expect(await token.soulbound()).to.be.true;
    });
  });

  describe("Делегирование", function () {
    beforeEach(async function () {
      await token.connect(owner).register(alice.address, "0x");
      await token.connect(owner).register(bob.address, "0x");
    });

    it("Должен делегировать голос", async function () {
      await token.connect(alice).delegate(bob.address);
      expect(await token.delegates(alice.address)).to.equal(bob.address);
      // Примечание: проверка getVotes зависит от реализации ERC20Votes или кастомной логики
    });

    it("Должен мгновенно отзывать делегирование", async function () {
      await token.connect(alice).delegate(bob.address);
      await token.connect(alice).revokeDelegation();

      expect(await token.delegates(alice.address)).to.equal(ethers.ZeroAddress);
    });
  });
});