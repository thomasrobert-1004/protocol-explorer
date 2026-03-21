import React from "react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import NetworkStats from "@/components/dashboard/NetworkStats";
import BlockVisualizer from "@/components/dashboard/BlockVisualizer";
import TransactionFeed from "@/components/dashboard/TransactionFeed";
import ValidatorTable from "@/components/dashboard/ValidatorTable";
import NetworkCharts from "@/components/dashboard/NetworkCharts";

export default function Index() {
  return (
        <div className="min-h-screen bg-background text-foreground">
      <DashboardHeader />

      <main className="px-4 sm:px-6 py-4 space-y-4 max-w-[1600px] mx-auto">
        <NetworkStats />
        <BlockVisualizer />

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
          <div className="xl:col-span-3">
            <TransactionFeed />
          </div>
          <div className="xl:col-span-2">
            <ValidatorTable />
          </div>
        </div>

        <NetworkCharts />
      </main>
    </div>
  );
}
