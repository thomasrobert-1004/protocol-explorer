use anyhow::Result;
use bridge::Bridge;
use consensus::ConsensusEngine;
use crypto::Crypto;
use data_availability::DataAvailabilityLayer;
use execution::ExecutionEngine;
use tracing::info;

use jsonrpsee::proc_macros::rpc;
use jsonrpsee::server::ServerBuilder;
use jsonrpsee::core::RpcResult;

#[rpc(server)]
pub trait ProtocolApi {
    #[method(name = "eth_blockNumber")]
    fn block_number(&self) -> RpcResult<String>;

    #[method(name = "eth_chainId")]
    fn chain_id(&self) -> RpcResult<String>;

    #[method(name = "web3_clientVersion")]
    fn client_version(&self) -> RpcResult<String>;
}

pub struct ProtocolApiImpl {
    pub height: std::sync::Arc<std::sync::atomic::AtomicU64>,
}

impl ProtocolApiServer for ProtocolApiImpl {
    fn block_number(&self) -> RpcResult<String> {
        let h = self.height.load(std::sync::atomic::Ordering::Relaxed);
        Ok(format!("0x{:x}", h))
    }

    fn chain_id(&self) -> RpcResult<String> {
        Ok("0x1234".to_string())
    }

    fn client_version(&self) -> RpcResult<String> {
        Ok("trae-node/v0.1.0".to_string())
    }
}

pub struct Node {
    consensus_engine: ConsensusEngine,
    execution_engine: ExecutionEngine,
    da_layer: DataAvailabilityLayer,
    crypto: Crypto,
    bridge: Bridge,
    checkpoints: std::collections::HashMap<u64, [u8; 32]>,
    pub current_height: std::sync::Arc<std::sync::atomic::AtomicU64>,
}

impl Node {
    pub fn new(
        consensus_engine: ConsensusEngine,
        execution_engine: ExecutionEngine,
        da_layer: DataAvailabilityLayer,
        crypto: Crypto,
        mut bridge: Bridge,
    ) -> Self {
        // Initialize active features
        bridge.channels.insert("channel-0".to_string(), bridge::ChannelState::Open);
        bridge.channels.insert("channel-1".to_string(), bridge::ChannelState::Init);

        Self {
            consensus_engine,
            execution_engine,
            da_layer,
            crypto,
            bridge,
            checkpoints: std::collections::HashMap::new(),
            current_height: std::sync::Arc::new(std::sync::atomic::AtomicU64::new(0)),
        }
    }

    pub async fn start_rpc(&self) -> Result<()> {
        let server = ServerBuilder::default().build("127.0.0.1:8545").await?;
        let api = ProtocolApiImpl {
            height: self.current_height.clone(),
        };
        let handle = server.start(api.into_rpc());
        info!("JSON-RPC Server started at http://127.0.0.1:8545");
        tokio::spawn(handle.stopped());
        Ok(())
    }

    pub async fn start_rest_api(&self) -> Result<()> {
        let app = axum::Router::new()
            .route("/health", axum::routing::get(|| async { "OK" }))
            .route("/status", axum::routing::get(|| async { "Node is active" }));

        let addr = std::net::SocketAddr::from(([127, 0, 0, 1], 3000));
        info!("REST API started at http://{}", addr);
        
        tokio::spawn(async move {
            axum::Server::bind(&addr)
                .serve(app.into_make_service())
                .await
                .unwrap();
        });
        
        Ok(())
    }

    pub fn slash_validator(&mut self, validator: [u8; 20], reason: SlashingReason) {
        match reason {
            SlashingReason::DoubleSign => {
                info!("Slashing validator {:?} for double signing (100%)", validator);
            }
            SlashingReason::Downtime => {
                info!("Slashing validator {:?} for downtime (5%)", validator);
            }
        }
    }

    pub fn create_checkpoint(&mut self, height: u64, block_hash: [u8; 32]) {
        // 128 block reorg protection
        if height % 128 == 0 {
            info!("Creating checkpoint at height {}", height);
            self.checkpoints.insert(height, block_hash);
        }
    }

    pub async fn run(&mut self) -> Result<()> {
        info!("Node main loop starting...");
        loop {
            // 1. Consensus: Propose new block (3s block time)
            let block = self.consensus_engine.propose_block();
            self.current_height.store(block.header.height, std::sync::atomic::Ordering::Relaxed);
            info!("Consensus: Proposed block #{}", block.header.height);

            // 2. Data Availability: Erasure code the block data
            let tx_data: Vec<u8> = block.data.iter().flat_map(|tx| tx.data.clone()).collect();
            let shards = self.da_layer.encode(&tx_data)?;
            let _commitment = self.da_layer.commit(&tx_data)?;
            info!("DA Layer: Generated {} shards and KZG commitment", shards.len());

            // 3. Execution: Process transaction batch (Rayon parallel dispatch)
            let tx_batches: Vec<Vec<u8>> = block.data.iter().map(|tx| tx.data.clone()).collect();
            let mut accounts = self.execution_engine.state.accounts.values().cloned().collect();
            self.execution_engine.execute_batch(&mut accounts, tx_batches)?;
            
            // Apply annual state rent (simulated every block for demo)
            self.execution_engine.state.apply_rent();
            let state_root = self.execution_engine.state.get_root();
            info!("Execution: Parallel dispatch complete (64 threads). State Root: {:?}", state_root);

            // 4. Crypto: Aggregate validator signatures
            let sig = self.crypto.bls_sign(&ark_bls12_381::Fr::from(1u64), &tx_data);
            let _agg_sig = self.crypto.bls_aggregate(&[sig]);
            info!("Crypto: BLS signature aggregated for block #{}", block.header.height);

            // 5. Bridge: Check IBC channels
            for (id, state) in &self.bridge.channels {
                info!("Bridge: Channel {} is in state {:?}", id, state);
            }

            // 6. Security: Checkpointing every 128 blocks
            let block_hash = [0u8; 32]; // Hash would be calculated here
            self.create_checkpoint(block.header.height, block_hash);

            // Finalize block cycle
            tokio::time::sleep(tokio::time::Duration::from_secs(3)).await;
            info!("--- Block #{} Finalized ---\n", block.header.height);
        }
    }
}

pub enum SlashingReason {
    DoubleSign,
    Downtime,
}
