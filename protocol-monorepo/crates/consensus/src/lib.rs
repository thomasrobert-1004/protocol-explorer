use serde::{Deserialize, Serialize};
use serde_big_array::BigArray;
use std::collections::HashMap;
use tracing::{info, warn};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Block {
    pub header: BlockHeader,
    pub data: Vec<Transaction>,
    pub last_commit: Option<Commit>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct BlockHeader {
    pub height: u64,
    pub parent_hash: [u8; 32],
    pub state_root: [u8; 32],
    pub proposer: [u8; 20],
    pub timestamp: u64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Transaction {
    pub data: Vec<u8>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Commit {
    pub height: u64,
    pub round: u32,
    pub block_id: [u8; 32],
    pub signatures: Vec<BlsSignature>, // BLS aggregated signature
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct BlsSignature(#[serde(with = "BigArray")] pub [u8; 96]);

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ConsensusState {
    Propose,
    Prevote,
    Precommit,
    Commit,
}

pub struct ConsensusEngine {
    pub height: u64,
    pub round: u32,
    pub state: ConsensusState,
    pub validators: Vec<[u8; 20]>,
    pub votes: HashMap<u32, Vec<Vote>>,
    pub blocks: HashMap<[u8; 32], Block>, // Hash to block mapping
    pub weight: HashMap<[u8; 32], u64>,    // Cumulative weight for GHOST
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Vote {
    pub height: u64,
    pub round: u32,
    pub vote_type: VoteType,
    pub block_id: [u8; 32],
    pub validator: [u8; 20],
    pub signature: BlsSignature,
}

#[derive(Debug, Clone, Copy, Serialize, Deserialize, PartialEq, Eq)]
pub enum VoteType {
    Prevote,
    Precommit,
}

impl ConsensusEngine {
    pub fn new() -> Self {
        Self {
            height: 1,
            round: 0,
            state: ConsensusState::Propose,
            validators: Vec::new(),
            votes: HashMap::new(),
            blocks: HashMap::new(),
            weight: HashMap::new(),
        }
    }

    pub fn heaviest_chain(&self) -> [u8; 32] {
        // Simplified GHOST rule: pick block with most votes
        let mut max_weight = 0;
        let mut best_block = [0; 32];
        for (hash, &w) in &self.weight {
            if w > max_weight {
                max_weight = w;
                best_block = *hash;
            }
        }
        best_block
    }

    pub fn add_block(&mut self, block: Block) {
        let hash = self.calculate_hash(&block);
        self.blocks.insert(hash, block.clone());
        // Update weights (simplified)
        *self.weight.entry(hash).or_insert(0) += 1;
    }

    fn calculate_hash(&self, block: &Block) -> [u8; 32] {
        // Placeholder for actual hashing (e.g., Keccak)
        let mut hash = [0; 32];
        hash[0..8].copy_from_slice(&block.header.height.to_le_bytes());
        hash
    }

    pub fn propose_block(&mut self) -> Block {
        self.height += 1;
        info!("Proposing block at height {}", self.height);
        
        // Generate a random number of active transactions (1-10)
        let tx_count = (std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).unwrap().as_secs() % 10) + 1;
        let mut transactions = Vec::new();
        for i in 0..tx_count {
            transactions.push(Transaction { data: vec![i as u8, (i+1) as u8, (i+2) as u8] });
        }

        Block {
            header: BlockHeader {
                height: self.height,
                parent_hash: [0; 32],
                state_root: [0; 32],
                proposer: [0; 20],
                timestamp: std::time::SystemTime::now()
                    .duration_since(std::time::UNIX_EPOCH)
                    .unwrap()
                    .as_secs(),
            },
            data: transactions,
            last_commit: None,
        }
    }

    pub fn handle_vote(&mut self, vote: Vote) {
        if vote.height != self.height {
            warn!("Received vote for wrong height: {}", vote.height);
            return;
        }
        self.votes.entry(vote.round).or_default().push(vote);
        self.check_transitions();
    }

    fn check_transitions(&mut self) {
        // Simple Tendermint transition logic
        let votes = self.votes.get(&self.round).cloned().unwrap_or_default();
        let prevotes = votes.iter().filter(|v| v.vote_type == VoteType::Prevote).count();
        let precommits = votes.iter().filter(|v| v.vote_type == VoteType::Precommit).count();

        let threshold = (self.validators.len() * 2 / 3) + 1;

        match self.state {
            ConsensusState::Propose => {
                // Wait for proposal, then move to Prevote
                self.state = ConsensusState::Prevote;
            }
            ConsensusState::Prevote => {
                if prevotes >= threshold {
                    self.state = ConsensusState::Precommit;
                }
            }
            ConsensusState::Precommit => {
                if precommits >= threshold {
                    self.state = ConsensusState::Commit;
                }
            }
            ConsensusState::Commit => {
                // Finalize block and move to next height
                info!("Block finalized at height {}", self.height);
                self.height += 1;
                self.round = 0;
                self.state = ConsensusState::Propose;
                self.votes.clear();
            }
        }
    }
}
