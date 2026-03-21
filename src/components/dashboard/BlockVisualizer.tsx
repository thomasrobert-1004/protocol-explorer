import React, { useEffect, useState, useRef } from "react";
import { generateBlock, type Block } from "@/lib/mockData";

function BlockCard({ block, isNew }: { block: Block; isNew: boolean }) {
  const fillPct = ((block.gasUsed / block.gasLimit) * 100).toFixed(0);

  return (
    <div
      className={`relative flex-shrink-0 w-[170px] rounded-xl bg-card/40 border border-border/40 p-4 
        transition-all duration-300
        hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]
        hover:border-primary/20
        ${isNew ? "animate-block-enter" : ""}`}
    >
      {/* Gas fill bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-xl overflow-hidden bg-secondary/30">
        <div
          className="h-full bg-primary transition-all duration-1000 ease-out shadow-[0_0_8px_hsl(var(--primary))]"
          style={{ width: `${fillPct}%` }}
        />
      </div>

      <div className="flex items-start justify-between mb-4">
        <span className="text-[15px] font-bold tracking-tight text-primary leading-none">
          #{block.number.toLocaleString()}
        </span>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-medium text-muted-foreground/60 leading-none">
            {new Date(block.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
          </span>
          <span className="text-[9px] font-bold text-muted-foreground/40 mt-0.5">AM</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center text-[12px]">
          <span className="text-muted-foreground/80 font-medium">Txs</span>
          <span className="font-bold text-foreground tabular-nums">{block.transactions}</span>
        </div>
        <div className="flex justify-between items-center text-[12px]">
          <span className="text-muted-foreground/80 font-medium">Gas</span>
          <span className="font-bold text-foreground tabular-nums">{fillPct}%</span>
        </div>
        <div className="flex justify-between items-center text-[12px]">
          <span className="text-muted-foreground/80 font-medium">Reward</span>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-primary tabular-nums">{block.reward}</span>
            <span className="text-[10px] font-bold text-primary opacity-80">PRO</span>
          </div>
        </div>
        <div className="pt-1">
          <div className="text-[11px] text-muted-foreground/50 font-medium truncate" title={block.validator}>
            {block.validator}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlockVisualizer() {
  const [blocks, setBlocks] = useState<Block[]>(() => {
    const initial: Block[] = [];
    for (let i = 0; i < 8; i++) initial.push(generateBlock());
    return initial;
  });
  const [newestId, setNewestId] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const newBlock = generateBlock();
      setNewestId(newBlock.number);
      setBlocks((prev) => [newBlock, ...prev.slice(0, 19)]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-lg bg-card border border-border/50 p-4 animate-slide-in stagger-2">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-foreground tracking-tight">
          Latest Blocks
        </h2>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-success animate-pulse-slow" />
          <span className="text-[11px] text-muted-foreground font-mono">Live</span>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin"
      >
        {blocks.map((block) => (
          <BlockCard
            key={block.number}
            block={block}
            isNew={block.number === newestId}
          />
        ))}
      </div>
    </div>
  );
}
