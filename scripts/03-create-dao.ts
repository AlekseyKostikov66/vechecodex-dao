import { ethers } from "hardhat";
import * as dotenv from "dotenv";
dotenv.config();

/**
 * Aragon OSx v1.3.0 — актуальные адреса на Arbitrum One
 * Источник: https://devs.aragon.org/docs/osx/deployments/
 * Перед mainnet деплоем ОБЯЗАТЕЛЬНО проверьте актуальность!
 */
const ARAGON_ARBITRUM = {
  DAOFactory: "0x325A2e0F3CCA2ddbaeBB4DfC38dB8D19216031C9",
  DAORegistry: "0x54Da23Ad1661398a4cC233EaEbA1c81e34a42b2a",
};

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Creating VECHECODEX DAO on Arbitrum One");
  console.log("Deployer:", deployer.address);

  const daoFactory = await ethers.getContractAt(
    "DAOFactory",
    ARAGON_ARBITRUM.DAOFactory
  );

  // Создаём DAO
  const tx = await daoFactory.createDao(
    {
      name: "VECHECODEX",
      subdomain: "vechecodex", // станет vechecodex.dao.eth
    },
    {
      trustedSetters: [],
      data: "0x",
    }
  );

  const receipt = await tx.wait();
  console.log("✅ DAO created!");
  console.log("Transaction hash:", receipt?.hash);
  console.log("\n📝 Найдите адрес DAO в событиях транзакции на Arbiscan и добавьте в .env:");
  console.log("DAO_ADDRESS=0x...");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});