use contracts_std::{Contract, ContractError, ERC20};
use serde::{Deserialize, Serialize};

pub struct TokenContract {
    pub erc20: ERC20,
}

#[derive(Serialize, Deserialize)]
pub enum TokenExecuteMsg {
    Transfer { recipient: [u8; 20], amount: u128 },
    Approve { spender: [u8; 20], amount: u128 },
    TransferFrom { sender: [u8; 20], recipient: [u8; 20], amount: u128 },
}

impl Contract for TokenContract {
    type InstantiateMsg = (String, String, u8, u128);
    type ExecuteMsg = TokenExecuteMsg;
    type QueryMsg = ();

    fn instantiate(&self, _msg: Self::InstantiateMsg) -> Result<(), ContractError> {
        Ok(())
    }

    fn execute(&self, _msg: Self::ExecuteMsg) -> Result<(), ContractError> {
        Ok(())
    }
}

// ERC-721 NFT
#[derive(Serialize, Deserialize)]
pub struct ERC721 {
    pub name: String,
    pub symbol: String,
}

pub struct NFTContract {
    pub erc721: ERC721,
}

#[derive(Serialize, Deserialize)]
pub enum NFTExecuteMsg {
    Mint { recipient: [u8; 20], token_id: u256, metadata_uri: String },
    Transfer { recipient: [u8; 20], token_id: u256 },
}

#[derive(Serialize, Deserialize, PartialEq, Eq, PartialOrd, Ord)]
pub struct u256([u8; 32]);
