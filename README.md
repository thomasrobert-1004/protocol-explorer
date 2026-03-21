# Protocol Blockchain Monorepo 🚀

A high-performance, modular blockchain protocol built with Rust and Wasm. This project includes a complete execution layer, consensus engine, and a real-time monitoring dashboard.

## 🛠 Features

- **High Throughput**: Targeted 12,000 TPS using parallelized execution.
- **Modular Architecture**: Separated Consensus, Execution, and Data Availability layers.
- **Advanced Crypto**: BLS12-381 signatures and KZG commitments.
- **Smart Contracts**: Wasm-based runtime for DeFi and Token standards.
- **Real-time Dashboard**: Built with Vite, React, and Tailwind for network visualization.

## 🚀 Quick Start (10 Minutes)

### Prerequisites

- **Rust**: [Install Rust](https://rustup.rs/) (edition 2021)
- **Node.js**: [Install Node.js](https://nodejs.org/) (for the dashboard)

### 1. Initialize the Protocol CLI

Run the following from the root to create your first validator wallet:

```bash
cargo run -p cli --bin protocol-cli -- wallet create
```

### 2. Start the Blockchain Node

Initialize and run the node core:

```bash
cargo run -p node-core --bin protocol-node
```

The node will start its 3-second block production cycle and open a JSON-RPC server at `http://127.0.0.1:8545`.

### 3. Launch the Dashboard

In a separate terminal, start the frontend monitoring dashboard:

```bash
npm install
npm run dev
```

Visit `http://localhost:8080` (or the port shown in your terminal) to see the live network metrics.

## 🏗 Project Structure

- `protocol-monorepo/crates/`: Core blockchain components (Consensus, Execution, etc.)
- `protocol-monorepo/contracts/`: Smart contract logic (DeFi, Tokens)
- `src/`: Frontend dashboard source code
- `tests/`: End-to-end integration and performance tests

## 📚 Documentation

For deep technical details, refer to:
- [Architecture Whitepaper](protocol-monorepo/docs/whitepaper.md)
- [API Reference](protocol-monorepo/docs/api-reference.md)
- [Security Audit](protocol-monorepo/docs/security-audit.md)

---

Built with ❤️ by the Protocol Architecture Team.
