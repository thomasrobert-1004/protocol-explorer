import React, { useMemo } from "react";
import { generateValidators, type Validator } from "@/lib/mockData";
import { Shield, ShieldAlert, ShieldOff } from "lucide-react";

const STATUS_CONFIG: Record<Validator["status"], { icon: React.ReactNode; color: string }> = {
  active: { icon: <Shield className="h-3.5 w-3.5" />, color: "text-success" },
  jailed: { icon: <ShieldAlert className="h-3.5 w-3.5" />, color: "text-destructive" },
  inactive: { icon: <ShieldOff className="h-3.5 w-3.5" />, color: "text-muted-foreground" },
};

export default function ValidatorTable() {
  const validators = useMemo(() => generateValidators(), []);

  return (
        <div className="rounded-lg bg-card border border-border/50 p-4 animate-slide-in stagger-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-foreground tracking-tight">
          Top Validators
        </h2>
        <span className="text-[11px] font-mono text-muted-foreground">
          {validators.filter((v) => v.status === "active").length} active
        </span>
      </div>

      {/* Mobile and Tablet View */}
      <div className="lg:hidden space-y-2">
        {validators.map((v) => {
          const cfg = STATUS_CONFIG[v.status];
          return (
            <div key={v.name} className="rounded-lg bg-secondary/30 p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={cfg.color}>{cfg.icon}</span>
                  <span className="font-medium text-foreground text-xs">{v.name}</span>
                </div>
                <span className={`text-xs ${v.uptime >= 99 ? "text-success" : v.uptime >= 97 ? "text-primary" : "text-destructive"}`}>
                  {v.uptime}%
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[11px]">
                <div className="text-center p-1 rounded-md bg-background/50">
                  <p className="text-muted-foreground">Stake</p>
                  <p className="font-mono text-foreground">{v.stake.toLocaleString()}</p>
                </div>
                <div className="text-center p-1 rounded-md bg-background/50">
                  <p className="text-muted-foreground">Delegators</p>
                  <p className="font-mono text-muted-foreground">{v.delegators.toLocaleString()}</p>
                </div>
                <div className="text-center p-1 rounded-md bg-background/50">
                  <p className="text-muted-foreground">Commission</p>
                  <p className="font-mono text-muted-foreground">{v.commission}%</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-border/50">
              {["Status", "Validator", "Stake (PRO)", "Delegators", "Uptime", "Commission"].map((h) => (
                <th
                  key={h}
                  className="text-left font-medium text-muted-foreground uppercase tracking-widest py-2 px-2 first:pl-0"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {validators
              .sort((a, b) => b.stake - a.stake)
              .map((v) => {
                const cfg = STATUS_CONFIG[v.status];
                return (
                  <tr
                    key={v.name}
                    className="border-b border-border/30 last:border-0 transition-colors hover:bg-secondary/30"
                  >
                    <td className="py-2.5 px-2 first:pl-0">
                      <span className={cfg.color}>{cfg.icon}</span>
                    </td>
                    <td className="py-2.5 px-2 font-medium text-foreground">
                      {v.name}
                    </td>
                    <td className="py-2.5 px-2 font-mono tabular-nums text-foreground">
                      {v.stake.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-2 font-mono tabular-nums text-muted-foreground">
                      {v.delegators.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-2 font-mono tabular-nums">
                      <span className={v.uptime >= 99 ? "text-success" : v.uptime >= 97 ? "text-primary" : "text-destructive"}>
                        {v.uptime}%
                      </span>
                    </td>
                    <td className="py-2.5 px-2 font-mono tabular-nums text-muted-foreground">
                      {v.commission}%
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
