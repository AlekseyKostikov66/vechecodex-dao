import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
<<<<<<< HEAD
=======
import "@nomicfoundation/hardhat-verify";
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465
import * as dotenv from "dotenv";

dotenv.config();

<<<<<<< HEAD
const PRIVATE_KEY = process.env.PRIVATE_KEY || "";
=======
const PRIVATE_KEY = process.env.PRIVATE_KEY || "0x0000000000000000000000000000000000000000000000000000000000000000";
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465
const ARBISCAN_API_KEY = process.env.ARBISCAN_API_KEY || "";

const config: HardhatUserConfig = {
  solidity: {
<<<<<<< HEAD
    version: "0.8.26",
    settings: {
      evmVersion: "cancun",
=======
    version: "0.8.20",
    settings: {
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
<<<<<<< HEAD
    hardhat: {
      chainId: 421614,
    },
    ...(PRIVATE_KEY
      ? {
          arbitrumSepolia: {
            url: "https://sepolia-rollup.arbitrum.io/rpc",
            chainId: 421614,
            accounts: [PRIVATE_KEY],
          },
          arbitrum: {
            url: "https://arb1.arbitrum.io/rpc",
            chainId: 42161,
            accounts: [PRIVATE_KEY],
          },
        }
      : {}),
=======
    hardhat: {},
    arbitrumSepolia: {
      url: "https://sepolia-rollup.arbitrum.io/rpc",
      chainId: 421614,
      accounts: [PRIVATE_KEY],
    },
    arbitrum: {
      url: "https://arb1.arbitrum.io/rpc",
      chainId: 42161,
      accounts: [PRIVATE_KEY],
    },
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465
  },
  etherscan: {
    apiKey: {
      arbitrumOne: ARBISCAN_API_KEY,
      arbitrumSepolia: ARBISCAN_API_KEY,
    },
  },
<<<<<<< HEAD
=======
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
>>>>>>> a35535b60b9b1321ba1a6cd6a40548d342a1c465
};

export default config;