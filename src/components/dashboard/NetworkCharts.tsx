import React, { useMemo, useEffect, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { generateTpsHistory, generateGasHistory } from "@/lib/mockData";

function ChartCard({
  title,
  children,
  delay,
}: {
  title: string;
  children: React.ReactNode;
  delay?: string;
}) {
  return (
    <div className={`rounded-lg bg-card border border-border/50 p-4 animate-slide-in ${delay || ""}`}>
      <h3 className="text-sm font-semibold text-foreground tracking-tight mb-3">
        {title}
      </h3>
      {children}
    </div>
  );
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md bg-secondary border border-border px-3 py-2 shadow-lg">
      <p className="text-[10px] text-muted-foreground mb-1">{label}</p>
      <p className="text-xs font-mono font-semibold text-foreground tabular-nums">
        {payload[0].value.toLocaleString()}
      </p>
    </div>
  );
}

export default function NetworkCharts() {
  const [tpsData, setTpsData] = useState(() => generateTpsHistory(30));
  const gasData = useMemo(() => generateGasHistory(30), []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTpsData((prev) => {
        const next = [...prev.slice(1)];
        next.push({
          time: `${parseInt(prev[prev.length - 1].time) + 1}s`,
          tps: Math.floor(Math.random() * 4000) + 8000,
        });
        return next;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <ChartCard title="Throughput (TPS)" delay="stagger-5">
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={tpsData}>
              <defs>
                <linearGradient id="tpsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(38, 92%, 55%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(38, 92%, 55%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="time"
                tick={{ fontSize: 10, fill: "hsl(215, 12%, 50%)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "hsl(215, 12%, 50%)" }}
                axisLine={false}
                tickLine={false}
                width={45}
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="tps"
                stroke="hsl(38, 92%, 55%)"
                strokeWidth={2}
                fill="url(#tpsGradient)"
                animationDuration={300}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>

      <ChartCard title="Gas Price (gwei)" delay="stagger-6">
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={gasData}>
              <defs>
                <linearGradient id="gasGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(152, 60%, 48%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(152, 60%, 48%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="time"
                tick={{ fontSize: 10, fill: "hsl(215, 12%, 50%)" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "hsl(215, 12%, 50%)" }}
                axisLine={false}
                tickLine={false}
                width={35}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="gasPrice"
                stroke="hsl(152, 60%, 48%)"
                strokeWidth={2}
                fill="url(#gasGradient)"
                animationDuration={300}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </ChartCard>
    </div>
  );
}
