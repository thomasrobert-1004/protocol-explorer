use anyhow::Result;
use clap::Parser;
use node_core::Node;
use tracing::info;

#[derive(Parser, Debug)]
#[command(author, version, about, long_about = None)]
struct Args {
    #[arg(short, long, default_value = "config.json")]
    config: String,
}

#[tokio::main]
async fn main() -> Result<()> {
    tracing_subscriber::fmt::init();
    let _args = Args::parse();

    info!("Starting Protocol Node...");

    // Initialize components with defaults for Phase 1
    // These will be properly configured in later phases
    let consensus = consensus::ConsensusEngine::new();
    let execution = execution::ExecutionEngine::new();
    let da = data_availability::DataAvailabilityLayer::new();
    let crypto = crypto::Crypto::new();
    let bridge = bridge::Bridge::new();

    let mut node = Node::new(consensus, execution, da, crypto, bridge);

    // Start JSON-RPC server
    node.start_rpc().await?;
    
    // Start REST API
    node.start_rest_api().await?;

    info!("Node initialized. Running main loop...");
    node.run().await?;

    Ok(())
}
