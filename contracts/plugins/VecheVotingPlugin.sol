// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.20;

/**
 * @title VecheVotingPlugin
 * @notice Кастомный плагин голосования для Aragon OSx
 * @dev Использует токен VECHE (ERC-721 soulbound) для голосования
 */
contract VecheVotingPlugin {
    address public vecheToken;
    address public dao;
    
    struct Proposal {
        string description;
        uint256 yesVotes;
        uint256 noVotes;
        uint256 endTime;
        bool executed;
        mapping(address => bool) hasVoted;
    }
    
    Proposal[] public proposals;
    
    constructor(address _vecheToken, address _dao) {
        vecheToken = _vecheToken;
        dao = _dao;
    }
    
    /**
     * @notice Создание нового пропозала
     */
    function createProposal(string memory description, uint256 duration) external {
        Proposal storage newProposal = proposals.push();
        newProposal.description = description;
        newProposal.endTime = block.timestamp + duration;
        newProposal.executed = false;
    }
    
    /**
     * @notice Голосование по пропозалу
     */
    function vote(uint256 proposalId, bool support) external {
        Proposal storage proposal = proposals[proposalId];
        require(block.timestamp < proposal.endTime, "Voting ended");
        require(!proposal.hasVoted[msg.sender], "Already voted");
        
        // Проверяем, что голосующий имеет токен VECHE
        // (в реальном контракте здесь будет проверка через VecheToken)
        
        proposal.hasVoted[msg.sender] = true;
        
        if (support) {
            proposal.yesVotes++;
        } else {
            proposal.noVotes++;
        }
    }
    
    /**
     * @notice Получение количества пропозалов
     */
    function getProposalCount() external view returns (uint256) {
        return proposals.length;
    }
}