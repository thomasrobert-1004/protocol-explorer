use clap::{Parser, Subcommand};

#[derive(Parser)]
#[command(name = "protocol")]
#[command(about = "Protocol Blockchain CLI", long_about = None)]
pub struct Cli {
    #[command(subcommand)]
    pub command: Commands,
}

#[derive(Subcommand)]
pub enum Commands {
    /// Node operations
    Node {
        #[command(subcommand)]
        action: NodeAction,
    },
    /// Wallet operations
    Wallet {
        #[command(subcommand)]
        action: WalletAction,
    },
    /// Contract operations
    Contract {
        #[command(subcommand)]
        action: ContractAction,
    },
    /// Bridge operations
    Bridge {
        #[command(subcommand)]
        action: BridgeAction,
    },
}

#[derive(Subcommand)]
pub enum NodeAction {
    Init,
    Run,
    Status,
}

#[derive(Subcommand)]
pub enum WalletAction {
    Create,
    Import { mnemonic: String },
    Send { recipient: String, amount: u128 },
}

#[derive(Subcommand)]
pub enum ContractAction {
    Deploy { wasm_path: String },
    Call { address: String, data: String },
    Upgrade { address: String, new_wasm_path: String },
}

#[derive(Subcommand)]
pub enum BridgeAction {
    Relay { packet_id: String },
    Claim { proof: String },
}
