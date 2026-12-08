import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying verifiers from:", deployer.address);

  const GitcoinVerifier = await ethers.getContractFactory("GitcoinPassportVerifier");
  const gitcoin = await GitcoinVerifier.deploy();
  await gitcoin.waitForDeployment();

  const address = await gitcoin.getAddress();
  console.log("✅ GitcoinPassportVerifier deployed to:", address);
  console.log("\n📝 Добавьте в .env:");
  console.log(`GITCOIN_VERIFIER_ADDRESS=${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});