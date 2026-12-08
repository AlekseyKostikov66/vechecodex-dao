// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./verifiers/IVerifier.sol";

/**
 * @title VecheToken
 * @notice Непередаваемый (soulbound) токен управления VECHE для VECHECODEX DAO
 * @dev Реализует ERC-6884: токен не продаётся, не сгорает, не наследуется,
 *      но право голоса можно делегировать с мгновенным отзывом.
 *      Интегрируется с Aragon OSx на Arbitrum One.
 */
contract VecheToken is ERC721, Ownable {
    uint256 private _tokenIdCounter;

    mapping(address => bool) public isMember;
    mapping(address => uint256) public memberTokenId;
    mapping(address => address) public delegates;
    mapping(address => uint256) public delegatedVotes;
    mapping(address => bool) public verifiers;

    event MemberRegistered(address indexed member, uint256 indexed tokenId);
    event MemberRevoked(address indexed member, string reason);
    event DelegateChanged(address indexed delegator, address indexed toDelegate);
    event DelegationRevoked(address indexed delegator);
    event VerifierAdded(address indexed verifier);
    event VerifierRemoved(address indexed verifier);

    constructor() Ownable(msg.sender) ERC721("Veche Token", "VECHE") {}

    // ===== Управление верификаторами =====

    function addVerifier(address verifier) external onlyOwner {
        require(verifier != address(0), "Invalid verifier");
        verifiers[verifier] = true;
        emit VerifierAdded(verifier);
    }

    function removeVerifier(address verifier) external onlyOwner {
        verifiers[verifier] = false;
        emit VerifierRemoved(verifier);
    }

    // ===== Регистрация участника =====

    /**
     * @notice Регистрация нового участника после прохождения верификации
     * @param member Адрес нового участника
     * @param verificationData Данные верификации (например, score от Gitcoin)
     */
    function register(address member, bytes calldata verificationData) external {
        require(
            verifiers[msg.sender] || msg.sender == owner(),
            "Not authorized"
        );
        require(!isMember[member], "Already registered");
        require(member != address(0), "Invalid member");

        // Если вызвал внешний верификатор — проверяем данные
        if (verifiers[msg.sender]) {
            require(
                IVerifier(msg.sender).verify(member, verificationData),
                "Verification failed"
            );
        }

        _tokenIdCounter++;
        uint256 newTokenId = _tokenIdCounter;

        _safeMint(member, newTokenId);
        isMember[member] = true;
        memberTokenId[member] = newTokenId;

        emit MemberRegistered(member, newTokenId);
    }

    /**
     * @notice Отзыв членства (в случае смерти, взлома, нарушения правил)
     */
    function revokeMembership(address member, string calldata reason) external onlyOwner {
        require(isMember[member], "Not a member");

        // Отменяем делегирование, если было
        address currentDelegate = delegates[member];
        if (currentDelegate != address(0)) {
            delegatedVotes[currentDelegate]--;
            delete delegates[member];
        }

        isMember[member] = false;
        emit MemberRevoked(member, reason);
    }

    // ===== Делегирование =====

    /**
     * @notice Делегирование права голоса другому участнику
     */
    function delegate(address to) external {
        require(isMember[msg.sender], "Not a member");
        require(isMember[to], "Delegate not a member");
        require(to != msg.sender, "Cannot delegate to self");

        address current = delegates[msg.sender];
        if (current != address(0)) {
            delegatedVotes[current]--;
        }

        delegates[msg.sender] = to;
        delegatedVotes[to]++;

        emit DelegateChanged(msg.sender, to);
    }

    /**
     * @notice Мгновенный отзыв делегирования
     */
    function revokeDelegation() external {
        address current = delegates[msg.sender];
        require(current != address(0), "No active delegation");

        delegatedVotes[current]--;
        delete delegates[msg.sender];

        emit DelegationRevoked(msg.sender);
    }

    // ===== Просмотр данных =====

    /**
     * @notice Получение веса голоса (свой + делегированный)
     */
    function getVotes(address voter) external view returns (uint256) {
        if (!isMember[voter]) return 0;
        return 1 + delegatedVotes[voter];
    }

    /**
     * @notice Проверка, что токен soulbound (ERC-6884)
     */
    function soulbound() external pure returns (bool) {
        return true;
    }

    function totalMembers() external view returns (uint256) {
        return _tokenIdCounter;
    }

    // ===== Блокировка передачи (soulbound) =====

    function _update(address to, uint256 tokenId, address auth)
        internal
        override
        returns (address)
    {
        address from = _ownerOf(tokenId);

        // Разрешаем только минтинг (from == address(0)) и сжигание (to == address(0))
        if (from != address(0) && to != address(0)) {
            revert("VECHE is soulbound: non-transferable");
        }

        return super._update(to, tokenId, auth);
    }
}