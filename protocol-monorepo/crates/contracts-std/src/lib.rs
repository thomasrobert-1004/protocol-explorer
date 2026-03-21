use cosmwasm_std::{Deps, DepsMut, Env, MessageInfo, Response, StdResult};
use schemars::JsonSchema;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub enum ContractError {
    Unauthorized,
    InsufficientFunds,
    InvalidInput,
    ReentrancyDetected,
}

pub trait Contract {
    type InstantiateMsg;
    type ExecuteMsg;
    type QueryMsg;

    fn instantiate(&self, msg: Self::InstantiateMsg) -> Result<(), ContractError>;
    fn execute(&self, msg: Self::ExecuteMsg) -> Result<(), ContractError>;
}

// ERC-20 Standard
#[derive(Debug, Serialize, Deserialize)]
pub struct ERC20 {
    pub name: String,
    pub symbol: String,
    pub decimals: u8,
    pub total_supply: u128,
}

// AMM Constant Product (x * y = k)
pub struct AMM {
    pub reserve_x: u128,
    pub reserve_y: u128,
    pub fee_bps: u16, // 30 for 0.3%
}

impl AMM {
    pub fn swap(&mut self, amount_in: u128, x_to_y: bool) -> u128 {
        let fee = (amount_in * self.fee_bps as u128) / 10000;
        let input_with_fee = amount_in - fee;
        
        if x_to_y {
            let amount_out = (self.reserve_y * input_with_fee) / (self.reserve_x + input_with_fee);
            self.reserve_x += input_with_fee;
            self.reserve_y -= amount_out;
            amount_out
        } else {
            let amount_out = (self.reserve_x * input_with_fee) / (self.reserve_y + input_with_fee);
            self.reserve_y += input_with_fee;
            self.reserve_x -= amount_out;
            amount_out
        }
    }
}
