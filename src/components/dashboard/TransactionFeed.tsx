import React, { useEffect, useState } from "react";
import { generateTransaction, type Transaction } from "@/lib/mockData";
import { ArrowRight, FileCode, Lock, Unlock } from "lucide-react";

const TX_TYPE_CONFIG: Record<Transaction["type"], { icon: React.ReactNode; label: string; color: string }> = {
  transfer: { icon: <ArrowRight className="h-3 w-3" />, label: "Transfer", color: "text-primary" },
  contract: { icon: <FileCode className="h-3 w-3" />, label: "Contract", color: "text-foreground" },
  stake: { icon: <Lock className="h-3 w-3" />, label: "Stake", color: "text-success" },
  unstake: { icon: <Unlock className="h-3 w-3" />, label: "Unstake", color: "text-destructive" },
};

function TxRow({ tx, isNew }: { tx: Transaction; isNew: boolean }) {
  const config = TX_TYPE_CONFIG[tx.type];
  const timeAgo = Math.max(0, Math.floor((Date.now() - tx.timestamp) / 1000));

  return (
    <div
      className={`flex items-center gap-3 px-3 py-2.5 rounded-md 
        transition-all duration-200 ease-out hover:bg-secondary/50
        ${isNew ? "animate-slide-in opacity-0" : ""}`}
    >
      <div className={`shrink-0 rounded-md bg-secondary p-1.5 ${config.color}`}>
        {config.icon}
      </div>

      <div className="flex-1 min-w-0 flex items-center gap-3">
        <span className="text-xs font-mono text-primary truncate w-24" title={tx.hash}>
          {tx.hash.slice(0, 10)}...
        </span>
        <span className="text-[11px] text-muted-foreground hidden sm:inline">
          {tx.from}
        </span>
        <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0 hidden sm:block" />
        <span className="text-[11px] text-muted-foreground hidden sm:inline">
          {tx.to}
        </span>
      </div>

      <div className="shrink-0 text-right">
        <p className="text-xs font-mono text-foreground tabular-nums">
          {tx.value.toFixed(2)} PRO
        </p>
        <p className="text-[10px] text-muted-foreground tabular-nums">
          {timeAgo}s ago
        </p>
      </div>

      <div className="shrink-0 w-16 text-right">
        <span
          className={`inline-block text-[10px] font-medium px-1.5 py-0.5 rounded-sm ${
            tx.status === "confirmed"
              ? "bg-success/10 text-success"
              : "bg-primary/10 text-primary"
          }`}
        >
          {tx.status === "confirmed" ? "Confirmed" : "Pending"}
        </span>
      </div>
    </div>
  );
}

export default function TransactionFeed() {
  const [txs, setTxs] = useState<Transaction[]>(() => {
    return Array.from({ length: 12 }, () => generateTransaction(18_742_391));
  });
  const [newestHash, setNewestHash] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const newTx = generateTransaction(18_742_391 + Math.floor(Math.random() * 100));
      setNewestHash(newTx.hash);
      setTxs((prev) => [newTx, ...prev.slice(0, 24)]);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-lg bg-card border border-border/50 p-4 animate-slide-in stagger-3">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-foreground tracking-tight">
          Transaction Feed
        </h2>
        <span className="text-[11px] font-mono text-muted-foreground tabular-nums">
          {txs.length} recent
        </span>
      </div>

      <div className="space-y-0.5 max-h-[420px] overflow-y-auto">
        {txs.map((tx) => (
          <TxRow key={tx.hash} tx={tx} isNew={tx.hash === newestHash} />
        ))}
      </div>
    </div>
  );
}
