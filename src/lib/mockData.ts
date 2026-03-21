// Mock blockchain data generators

const ADDRESSES = [
  "0x7a2E...4f1B", "0x3cD8...9e2A", "0xB41f...7d3C", "0x92aE...1b5D",
  "0xf8C3...6a4E", "0x1dB7...8c2F", "0x5eA9...3f7G", "0xC64d...2e8H",
  "0x8bF1...5a9I", "0xD23e...4c6J", "0x6fA8...7b1K", "0xE95c...8d3L",
];

const VALIDATOR_NAMES = [
  "Meridian Labs", "Atlas Staking", "Forge Capital", "Sentinel Node",
  "Apex Validators", "Quantum Stake", "Iron Bridge", "Celestial Pool",
  "Granite Systems", "Helix Protocol", "Nova Validators", "Obsidian Node",
];

export interface Block {
  number: number;
  hash: string;
  timestamp: number;
  transactions: number;
  gasUsed: number;
  gasLimit: number;
  validator: string;
  reward: number;
  size: number;
}

export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: number;
  fee: number;
  status: "confirmed" | "pending";
  timestamp: number;
  block: number;
  type: "transfer" | "contract" | "stake" | "unstake";
}

export interface Validator {
  name: string;
  address: string;
  stake: number;
  delegators: number;
  uptime: number;
  blocksProduced: number;
  commission: number;
  status: "active" | "jailed" | "inactive";
}

function randomHex(len: number): string {
  return "0x" + Array.from({ length: len }, () => Math.floor(Math.random() * 16).toString(16)).join("");
}

let blockCounter = 18_742_391;

export function generateBlock(): Block {
  blockCounter++;
  return {
    number: blockCounter,
    hash: randomHex(64),
    timestamp: Date.now(),
    transactions: Math.floor(Math.random() * 180) + 40,
    gasUsed: Math.floor(Math.random() * 25_000_000) + 5_000_000,
    gasLimit: 30_000_000,
    validator: VALIDATOR_NAMES[Math.floor(Math.random() * VALIDATOR_NAMES.length)],
    reward: +(Math.random() * 2.5 + 0.5).toFixed(4),
    size: Math.floor(Math.random() * 800_000) + 200_000,
  };
}

export function generateTransaction(blockNum: number): Transaction {
  const types: Transaction["type"][] = ["transfer", "contract", "stake", "unstake"];
  return {
    hash: randomHex(64),
    from: ADDRESSES[Math.floor(Math.random() * ADDRESSES.length)],
    to: ADDRESSES[Math.floor(Math.random() * ADDRESSES.length)],
    value: +(Math.random() * 500).toFixed(4),
    fee: +(Math.random() * 0.015 + 0.002).toFixed(6),
    status: Math.random() > 0.05 ? "confirmed" : "pending",
    timestamp: Date.now() - Math.floor(Math.random() * 30_000),
    block: blockNum,
    type: types[Math.floor(Math.random() * types.length)],
  };
}

export function generateValidators(): Validator[] {
  return VALIDATOR_NAMES.map((name, i) => ({
    name,
    address: ADDRESSES[i] || randomHex(40),
    stake: Math.floor(Math.random() * 5_000_000) + 500_000,
    delegators: Math.floor(Math.random() * 2400) + 100,
    uptime: +(Math.random() * 2 + 98).toFixed(2),
    blocksProduced: Math.floor(Math.random() * 50_000) + 10_000,
    commission: +(Math.random() * 8 + 2).toFixed(1),
    status: Math.random() > 0.08 ? "active" : Math.random() > 0.5 ? "jailed" : "inactive",
  }));
}

export function generateTpsHistory(points: number): { time: string; tps: number }[] {
  return Array.from({ length: points }, (_, i) => ({
    time: `${i}s`,
    tps: Math.floor(Math.random() * 4000) + 8000,
  }));
}

export function generateGasHistory(points: number): { time: string; gasPrice: number }[] {
  return Array.from({ length: points }, (_, i) => ({
    time: `${i}m`,
    gasPrice: +(Math.random() * 8 + 6).toFixed(1),
  }));
}
