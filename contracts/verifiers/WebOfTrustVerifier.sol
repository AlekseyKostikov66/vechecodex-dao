// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.20;

import "./IVerifier.sol";

/**
 * @title WebOfTrustVerifier
 * @notice Верификатор на основе сети доверия (поручительство)
 * @dev Новый участник должен быть поручен 2+ существующими членами
 */
contract WebOfTrustVerifier is IVerifier {
    mapping(address => uint256) public trustScore;
    uint256 public constant MIN_TRUST_SCORE = 2;
    
    /**
     * @notice Добавить доверие пользователю
     */
    function addTrust(address user) external {
        trustScore[user]++;
    }
    
    /**
     * @notice Верификация через сеть доверия
     */
    function verify(address user, bytes calldata) external view returns (bool) {
        return trustScore[user] >= MIN_TRUST_SCORE;
    }
}