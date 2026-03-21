import React from "react";
import { Activity, BarChart3, Database, Users } from "lucide-react";

function StatCard({ label, value, subValue, icon: Icon, color }: { label: string; value: string; subValue: string; icon: React.ComponentType<{ className?: string }>; color: string }) {
  return (
        <div className="rounded-lg bg-card border border-border/50 p-3 grid grid-cols-[auto,1fr] items-center gap-4">
      <div className={`h-10 w-10 rounded-full ${color} flex items-center justify-center shrink-0`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">{label}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-xl font-mono font-bold text-foreground tabular-nums">{value}</h3>
          <span className="text-[10px] text-success font-mono">{subValue}</span>
        </div>
      </div>
    </div>
  );
}

export default function NetworkStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-in stagger-1">
      <StatCard label="Total Stake" value="1.2M PRO" subValue="+2.4%" icon={Database} color="bg-primary/10 text-primary" />
      <StatCard label="Active Nodes" value="1,248" subValue="+12" icon={Activity} color="bg-success/10 text-success" />
      <StatCard label="TPS" value="8,421" subValue="Peak: 12k" icon={BarChart3} color="bg-blue-500/10 text-blue-500" />
      <StatCard label="Delegators" value="42,891" subValue="+142" icon={Users} color="bg-purple-500/10 text-purple-500" />
    </div>
  );
}
