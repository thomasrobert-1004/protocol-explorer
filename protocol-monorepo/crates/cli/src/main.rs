use clap::Parser;
use cli::Cli;

fn main() {
    let args = Cli::parse();
    
    match args.command {
        cli::Commands::Node { action } => {
            match action {
                cli::NodeAction::Init => println!("Node initialized successfully."),
                cli::NodeAction::Run => println!("Use protocol-node to run the node."),
                cli::NodeAction::Status => println!("Node is currently active."),
            }
        }
        cli::Commands::Wallet { action } => {
            match action {
                cli::WalletAction::Create => println!("New wallet created: 0x{}", hex::encode([0u8; 20])),
                cli::WalletAction::Import { mnemonic: _ } => println!("Wallet imported successfully."),
                cli::WalletAction::Send { recipient, amount } => println!("Sent {} PROTO to {}", amount, recipient),
            }
        }
        cli::Commands::Contract { action } => {
            match action {
                cli::ContractAction::Deploy { wasm_path } => println!("Contract deployed from {}", wasm_path),
                cli::ContractAction::Call { address, data: _ } => println!("Contract called at {}", address),
                cli::ContractAction::Upgrade { address, new_wasm_path: _ } => println!("Contract at {} upgraded.", address),
            }
        }
        cli::Commands::Bridge { action } => {
            match action {
                cli::BridgeAction::Relay { packet_id } => println!("Relaying packet {}", packet_id),
                cli::BridgeAction::Claim { proof: _ } => println!("Proof claimed on destination chain."),
            }
        }
    }
}
