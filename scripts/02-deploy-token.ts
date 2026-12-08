import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying VecheToken from:", deployer.address);
  console.log("Balance:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "ETH");

  const VecheToken = await ethers.getContractFactory("VecheToken");
  const token = await VecheToken.deploy();
  await token.waitForDeployment();

  const address = await token.getAddress();
  console.log("✅ VecheToken deployed to:", address);
  console.log("\n📝 Добавьте в .env:");
  console.log(`VECHE_TOKEN_ADDRESS=${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});