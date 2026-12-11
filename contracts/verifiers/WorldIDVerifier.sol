// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.20;

import "./IVerifier.sol";

/**
 * @title WorldIDVerifier
 * @notice Верификатор на основе World ID (Worldcoin)
 * @dev Проверяет ZK-доказательство уникальности и возраста
 */
contract WorldIDVerifier is IVerifier {
    address public worldIDRouter;
    
    constructor(address _worldIDRouter) {
        worldIDRouter = _worldIDRouter;
    }
    
    /**
     * @notice Верификация через ZK-proof от World ID
     */
    function verify(address, bytes calldata proofData) external view returns (bool) {
        // Декодируем ZK-proof
        (
            uint256 nullifierHash,
            uint256 merkleRoot,
            uint256[8] memory proof
        ) = abi.decode(proofData, (uint256, uint256, uint256[8]));
        
        // Вызываем World ID Router для проверки
        (bool success, bytes memory result) = worldIDRouter.staticcall(
            abi.encodeWithSignature(
                "verifyProof(uint256,uint256,uint256[8])",
                merkleRoot,
                nullifierHash,
                proof
            )
        );
        
        if (!success) return false;
        return abi.decode(result, (bool));
    }
}