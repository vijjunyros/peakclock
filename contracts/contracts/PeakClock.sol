// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
// PeakClock — Timelock job scheduler
contract PeakClock {
    address public owner;
    uint256 public minDelay = 1 hours;
    struct Job { string description; uint256 executeAt; bool done; bool cancelled; uint256 createdAt; }
    Job[] public jobs;
    event Scheduled(uint256 indexed id, string description, uint256 executeAt);
    event Executed(uint256 indexed id);
    event Cancelled(uint256 indexed id);
    constructor() { owner = msg.sender; }
    modifier onlyOwner() { require(msg.sender == owner, "Not owner"); _; }
    function schedule(string calldata desc, uint256 delay) external onlyOwner returns (uint256) {
        require(delay >= minDelay, "Delay too short");
        jobs.push(Job(desc, block.timestamp + delay, false, false, block.timestamp));
        emit Scheduled(jobs.length - 1, desc, block.timestamp + delay);
        return jobs.length - 1;
    }
    function execute(uint256 jobId) external {
        Job storage j = jobs[jobId];
        require(!j.done && !j.cancelled, "Invalid job");
        require(block.timestamp >= j.executeAt, "Too early");
        j.done = true;
        emit Executed(jobId);
    }
    function cancel(uint256 jobId) external onlyOwner {
        require(!jobs[jobId].done, "Already done");
        jobs[jobId].cancelled = true;
        emit Cancelled(jobId);
    }
    function jobCount() external view returns (uint256) { return jobs.length; }
    function isReady(uint256 jobId) external view returns (bool) {
        Job storage j = jobs[jobId];
        return !j.done && !j.cancelled && block.timestamp >= j.executeAt;
    }
    function setMinDelay(uint256 d) external onlyOwner { minDelay = d; }
}