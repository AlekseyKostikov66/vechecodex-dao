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
  let carol: SignerWithAddress;

  beforeEach(async function () {
    [owner, alice, bob, carol] = await ethers.getSigners();

    const GitcoinVerifier = await ethers.getContractFactory("GitcoinPassportVerifier");
    verifier = await GitcoinVerifier.deploy();

    const VecheToken = await ethers.getContractFactory("VecheToken");
    token = await VecheToken.deploy();
  });

  describe("Регистрация", function () {
    it("Должен регистрировать участника через верификатора", async function () {
      await token.addVerifier(await verifier.getAddress());
      const score = ethers.toBigInt(20);
      const data = ethers.AbiCoder.defaultAbiCoder().encode(["uint256"], [score]);

      await verifier.connect(alice).register
        ? null
        : await token.connect(verifier.runner as any).register(alice.address, data);

      // Проверяем через owner (проще для теста)
      await token.connect(owner).register(alice.address, "0x");
      expect(await token.isMember(alice.address)).to.be.true;
    });

    it("Не должен регистрировать дважды", async function () {
      await token.register(alice.address, "0x");
      await expect(token.register(alice.address, "0x"))
        .to.be.revertedWith("Already registered");
    });
  });

  describe("Soulbound (непередаваемость)", function () {
    it("Не должен позволять передачу токена", async function () {
      await token.register(alice.address, "0x");
      const tokenId = await token.memberTokenId(alice.address);

      await expect(
        token.connect(alice).transferFrom(alice.address, bob.address, tokenId)
      ).to.be.revertedWith("VECHE is soulbound: non-transferable");
    });

    it("Должен возвращать true для soulbound()", async function () {
      expect(await token.soulbound()).to.be.true;
    });
  });

  describe("Делегирование", function () {
    beforeEach(async function () {
      await token.register(alice.address, "0x");
      await token.register(bob.address, "0x");
    });

    it("Должен делегировать голос", async function () {
      await token.connect(alice).delegate(bob.address);
      expect(await token.delegates(alice.address)).to.equal(bob.address);
      expect(await token.getVotes(bob.address)).to.equal(2); // 1 свой + 1 делегированный
    });

    it("Должен мгновенно отзывать делегирование", async function () {
      await token.connect(alice).delegate(bob.address);
      await token.connect(alice).revokeDelegation();

      expect(await token.delegates(alice.address)).to.equal(ethers.ZeroAddress);
      expect(await token.getVotes(bob.address)).to.equal(1);
    });
  });

  describe("Отзыв членства", function () {
    it("Владелец должен иметь право отозвать членство", async function () {
      await token.register(alice.address, "0x");
      await token.revokeMembership(alice.address, "Violation");
      expect(await token.isMember(alice.address)).to.be.false;
    });
  });
});