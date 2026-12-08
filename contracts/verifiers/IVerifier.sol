// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.20;

/**
 * @title IVerifier
 * @notice Универсальный интерфейс для всех верификаторов личности
 */
interface IVerifier {
    /**
     * @notice Проверка пользователя
     * @param user Адрес пользователя
     * @param data Данные верификации (ZK-proof, score и т.д.)
     * @return true если верификация успешна
     */
    function verify(address user, bytes calldata data) external view returns (bool);
}