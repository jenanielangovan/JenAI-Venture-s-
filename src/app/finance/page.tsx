"use client";

import React, { useState } from "react";
import { useStore } from "@/store/useStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import { BadgeDollarSign, Calculator, FileText, TrendingUp, Download, Sparkles } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Finance() {
  const { financials, openInspector } = useStore();

  const [subscribers, setSubscribers] = useState(150);
  const [avgTicket, setAvgTicket] = useState(49);

  const projectedMRR = subscribers * avgTicket;
  const projectedARR = projectedMRR * 12;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <BadgeDollarSign className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Capital Operations
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Financial Health & Revenue Simulation</h1>
        <p className="text-xs text-neutral-400">
          Track cash flow indexes, audit Stripe payments invoice queues, and project ARR scaling.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass-panel">
          <CardContent className="p-4 space-y-1">
            <span className="text-[10px] font-semibold text-neutral-500 uppercase">Gross Capital Inflow</span>
            <p className="text-2xl font-bold text-white tracking-tight">{formatCurrency(financials.revenue)}</p>
            <p className="text-[10px] text-neutral-500">Total processed Stripe demo payouts.</p>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardContent className="p-4 space-y-1">
            <span className="text-[10px] font-semibold text-neutral-500 uppercase">Telemetry Outflows</span>
            <p className="text-2xl font-bold text-white tracking-tight">{formatCurrency(financials.expenses)}</p>
            <p className="text-[10px] text-neutral-500">API keys compute & server hosting fees.</p>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardContent className="p-4 space-y-1">
            <span className="text-[10px] font-semibold text-neutral-500 uppercase">Net Free Cashflow</span>
            <p className="text-2xl font-bold text-green-400 tracking-tight">{formatCurrency(financials.cashFlow)}</p>
            <p className="text-[10px] text-neutral-500">Adjusted margins: ~71% efficiency.</p>
          </CardContent>
        </Card>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cashflow trends graph */}
        <Card className="lg:col-span-2 glass-panel flex flex-col h-[320px]">
          <CardHeader className="pb-1">
            <CardTitle className="text-xs">Cumulative Inflow Chart</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 w-full pt-4 pr-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={financials.mrrTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCashflow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0c0c0f", borderColor: "rgba(255,255,255,0.1)", borderRadius: "8px" }}
                  labelStyle={{ color: "#a3a3a3", fontSize: "11px" }}
                  itemStyle={{ color: "#fff", fontSize: "11px" }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={2} fillOpacity={1} fill="url(#colorCashflow)" name="Monthly Revenue" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* ARR Projections Simulator */}
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-1.5 text-white">
              <Calculator className="h-4 w-4 text-accent" /> ARR Scaling Simulator
            </CardTitle>
            <CardDescription className="text-[10px]">Model scaling curves for active SaaS.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-neutral-500">
                <span>Active Accounts</span>
                <span className="text-white font-medium">{subscribers} users</span>
              </div>
              <input
                type="range"
                min="10"
                max="1000"
                step="10"
                value={subscribers}
                onChange={(e) => setSubscribers(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-accent"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-neutral-500">
                <span>ARPU (Ticket)</span>
                <span className="text-white font-medium">${avgTicket}/mo</span>
              </div>
              <input
                type="range"
                min="9"
                max="299"
                step="5"
                value={avgTicket}
                onChange={(e) => setAvgTicket(Number(e.target.value))}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-accent"
              />
            </div>

            {/* Calculations outputs */}
            <div className="border-t border-white/[0.04] pt-3.5 space-y-2 font-mono text-[11px] text-neutral-400">
              <div className="flex justify-between">
                <span>MRR Target:</span>
                <span className="text-white">{formatCurrency(projectedMRR)}</span>
              </div>
              <div className="flex justify-between border-t border-white/[0.02] pt-2 text-xs font-semibold">
                <span className="text-accent">ARR Run Rate:</span>
                <span className="text-green-400">{formatCurrency(projectedARR)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Invoice Ledger lists */}
      <Card className="glass-panel">
        <CardHeader>
          <CardTitle className="text-sm">Processed Invoices Ledger</CardTitle>
          <CardDescription className="text-[10px]">List of invoices processed in Stripe demo portal.</CardDescription>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto text-xs">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/5 bg-neutral-950 text-neutral-500 font-semibold uppercase tracking-wider text-[9px]">
                <th className="p-4">Invoice ID</th>
                <th className="p-4">Client</th>
                <th className="p-4">Issued Date</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03] text-[11px]">
              {financials.invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-white/[0.01] transition-colors">
                  <td className="p-4 font-semibold text-white">{inv.id}</td>
                  <td className="p-4 text-neutral-300 font-medium">{inv.client}</td>
                  <td className="p-4 font-mono text-neutral-500 text-[10px]">{inv.date}</td>
                  <td className="p-4 font-mono font-medium text-white">{formatCurrency(inv.amount)}</td>
                  <td className="p-4">
                    <Badge variant={inv.status === "paid" ? "success" : inv.status === "pending" ? "warning" : "danger"}>
                      {inv.status.toUpperCase()}
                    </Badge>
                  </td>
                  <td className="p-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs text-accent cursor-pointer"
                      onClick={() => openInspector("invoice", inv)}
                    >
                      Audit Ledger
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
