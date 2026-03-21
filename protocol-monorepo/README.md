# Protocol Monorepo

This repository contains the source code for the Protocol blockchain.

## Architecture

```mermaid
graph TD
    subgraph "Node Core"
        NC[Node Runner]
        NC --> CE[Consensus Engine]
        NC --> EE[Execution Engine]
        NC --> DA[Data Availability]
        NC --> CR[Crypto Primitives]
        NC --> BR[Bridge/IBC]
    end

    subgraph "Execution Layer"
        EE --> WVM[Wasmtime VM]
        EE --> EVM[EVM Compatibility]
        EE --> RAY[Rayon Parallel Dispatch]
    end

    subgraph "Consensus Layer"
        CE --> TM[Tendermint BFT]
        CE --> BLS[BLS Aggregation]
    end

    subgraph "Data Availability"
        DA --> RS[Reed-Solomon Erasure]
        DA --> KZG[KZG Commitments]
    end

    subgraph "Storage"
        MPT[Merkle Patricia Trie v2]
    end

    EE --> MPT
    DA --> MPT
```

## 10-Minute Setup Guide

### Prerequisites

- [Rust](https://www.rust-lang.org/tools/install)
- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)

### Build

```bash
cargo build --release
```

### Run

```bash
docker-compose -f docker-compose.devnet.yml up
```

This will start a 3-node devnet. You can interact with the chain via the JSON-RPC API at `http://localhost:8545`.
