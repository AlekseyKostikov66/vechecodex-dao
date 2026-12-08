import { ethers } from "hardhat";
import * as dotenv from "dotenv";
dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  const daoAddress = process.env.DAO_ADDRESS;
  const tokenAddress = process.env.VECHE_TOKEN_ADDRESS;
  const verifierAddress = process.env.GITCOIN_VERIFIER_ADDRESS;

  if (!daoAddress || !tokenAddress || !verifierAddress) {
    throw new Error("Заполните DAO_ADDRESS, VECHE_TOKEN_ADDRESS, GITCOIN_VERIFIER_ADDRESS в .env");
  }

  console.log("Настройка VECHECODEX DAO...");
  console.log("DAO:", daoAddress);
  console.log("VECHE Token:", tokenAddress);
  console.log("Gitcoin Verifier:", verifierAddress);

  // 1. Регистрируем верификатор в токене
  const vecheToken = await ethers.getContractAt("VecheToken", tokenAddress);
  const tx1 = await vecheToken.addVerifier(verifierAddress);
  await tx1.wait();
  console.log("✅ Gitcoin верификатор добавлен в VecheToken");

  // 2. Передаём владение токеном DAO (опционально, для децентрализации)
  // const tx2 = await vecheToken.transferOwnership(daoAddress);
  // await tx2.wait();
  // console.log("✅ Владение токеном передано DAO");

  console.log("\n🎉 VECHECODEX DAO настроен на Arbitrum One!");
  console.log("Следующие шаги:");
  console.log("1. Установите Voting Plugin через Aragon App");
  console.log("2. Зарегистрируйте vechecodex.eth в ENS");
  console.log("3. Разверните frontend");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});