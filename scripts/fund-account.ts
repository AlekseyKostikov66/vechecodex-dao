import { ethers } from "hardhat";

async function main() {
  // Это ваш адрес, который вы мне прислали
  const myAddress = "0x05d017242439229AC9776e2CA3C107d4563A5979"; 
  
  // Получаем "богатый" тестовый аккаунт Hardhat (у него 10 000 ETH)
  const [richAccount] = await ethers.getSigners();
  
  console.log(`💸 Отправляем 10 тестовых ETH на ${myAddress}...`);
  
  // Отправляем транзакцию
  const tx = await richAccount.sendTransaction({
    to: myAddress,
    value: ethers.parseEther("10.0"), // 10 ETH
  });
  
  await tx.wait();
  console.log("✅ Успешно! Теперь проверьте баланс в MetaMask.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});