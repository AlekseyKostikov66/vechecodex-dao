// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.20;

import "./IVerifier.sol";

/**
 * @title GitcoinPassportVerifier
 * @notice Верификатор на основе Gitcoin Passport score
 */
contract GitcoinPassportVerifier is IVerifier {
    uint256 public constant MIN_SCORE = 15;

    function verify(address, bytes calldata data) external pure returns (bool) {
        uint256 score = abi.decode(data, (uint256));
        return score >= MIN_SCORE;
    }
}