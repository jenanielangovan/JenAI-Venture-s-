"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Sparkles, TrendingUp, DollarSign, Calculator, AlertTriangle, CheckCircle, Info } from "lucide-react";

export default function Research() {
  const [calcAudits, setCalcAudits] = useState(50);
  const [calcPrice, setCalcPrice] = useState(19);

  const estimatedRevenue = calcAudits * calcPrice;
  const estimatedCost = calcAudits * 0.15; // $0.15 API cost per audit
  const estimatedProfit = estimatedRevenue - estimatedCost;

  const competitors = [
    { name: "SpeedAudit.io", price: "$49/audit", time: "1-2 days", automation: "Partial (Scraper + manual review)", strengths: "High depth detail", weaknesses: "Very slow delivery" },
    { name: "Lighthouse Pro", price: "Free CLI", time: "Instant", automation: "Full CLI", strengths: "Accurate metrics", weaknesses: "Technical only; no business copy tips" },
    { name: "SEO Launchpad Agency", price: "$499/mo retainer", time: "3-5 days", automation: "None", strengths: "High human trust", weaknesses: "High cost, slow scaling" },
  ];

  const trends = [
    { title: "SaaS Performance Optimization", searchVol: "12,400/mo", growth: "+35% QoQ", opportunity: "High" },
    { title: "Automated SEO Outbound Audits", searchVol: "4,800/mo", growth: "+120% YoY", opportunity: "Very High" },
    { title: "Core Web Vitals Retainers", searchVol: "8,900/mo", growth: "+15% QoQ", opportunity: "Medium" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Venture Intelligence
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Market Research & Niche Analysis</h1>
        <p className="text-xs text-neutral-400">
          Analyze competitive spacing, evaluate search trends, and calculate unit economics.
        </p>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Market Trends & SWOT */}
        <div className="lg:col-span-2 space-y-6">
          {/* Trend Analysis */}
          <Card className="glass-panel">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Search Density & Opportunity Index</CardTitle>
              <CardDescription className="text-xs">Identified search trends scoped by AI Aria-Research.</CardDescription>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {trends.map((t, idx) => (
                  <div key={idx} className="bg-neutral-950 p-3 rounded-lg border border-white/[0.03] space-y-1.5 text-xs">
                    <span className="text-[10px] text-neutral-500 font-semibold truncate block">{t.title}</span>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-white font-mono">{t.searchVol}</span>
                      <span className="text-green-400 text-[10px] font-bold">{t.growth}</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-white/[0.02] pt-1.5 mt-1 text-[10px]">
                      <span className="text-neutral-500">Opp:</span>
                      <span className="text-accent font-semibold">{t.opportunity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* SWOT Analysis */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="glass-panel border-green-500/10">
              <CardHeader className="pb-1">
                <CardTitle className="text-xs text-green-400">Strengths (S) & Opportunities (O)</CardTitle>
              </CardHeader>
              <CardContent className="text-[11px] text-neutral-400 space-y-2 leading-relaxed pt-2">
                <div className="flex gap-2 items-start">
                  <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />
                  <p><strong>Speed disruption</strong>: Instant PDF deliveries bypass typical agency 3-day wait windows completely.</p>
                </div>
                <div className="flex gap-2 items-start">
                  <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />
                  <p><strong>Personalized Outbound</strong>: Sending exact PageSpeed metrics in cold emails drives open rates up to 45%.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-panel border-red-500/10">
              <CardHeader className="pb-1">
                <CardTitle className="text-xs text-red-400">Weaknesses (W) & Threats (T)</CardTitle>
              </CardHeader>
              <CardContent className="text-[11px] text-neutral-400 space-y-2 leading-relaxed pt-2">
                <div className="flex gap-2 items-start">
                  <AlertTriangle className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                  <p><strong>API dependency</strong>: Sudden changes to Google PageSpeed scoring APIs could disrupt internal script logic.</p>
                </div>
                <div className="flex gap-2 items-start">
                  <AlertTriangle className="h-3.5 w-3.5 text-red-400 shrink-0 mt-0.5" />
                  <p><strong>Low barriers</strong>: Competitors can easily copy the automated cold outreach workflow once exposed.</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Competitor matrix */}
          <Card className="glass-panel">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Competitor Landscape Matrix</CardTitle>
            </CardHeader>
            <CardContent className="p-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-white/5 bg-neutral-950 text-neutral-500 font-semibold uppercase tracking-wider text-[9px]">
                    <th className="p-3">Competitor</th>
                    <th className="p-3">Pricing Plan</th>
                    <th className="p-3">Turnaround</th>
                    <th className="p-3">Automation</th>
                    <th className="p-3">Vulnerability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.03] text-[11px]">
                  {competitors.map((c, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.01] transition-colors">
                      <td className="p-3 font-semibold text-white">{c.name}</td>
                      <td className="p-3 font-mono text-neutral-300">{c.price}</td>
                      <td className="p-3 text-neutral-400">{c.time}</td>
                      <td className="p-3 text-neutral-400">{c.automation}</td>
                      <td className="p-3 text-neutral-500 italic">{c.weaknesses}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        {/* Pricing Calculator & Saved Reports */}
        <div className="space-y-6">
          {/* Unit Economics Calculator */}
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-1.5 text-white">
                <Calculator className="h-4 w-4 text-accent" /> Pricing Calculator
              </CardTitle>
              <CardDescription className="text-[10px]">Model revenue yields based on audit volumes.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-neutral-500">
                    <span>Monthly Sales Vol</span>
                    <span className="text-white font-medium">{calcAudits} audits</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="200"
                    step="5"
                    value={calcAudits}
                    onChange={(e) => setCalcAudits(Number(e.target.value))}
                    className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-neutral-500">
                    <span>Unit Pricing</span>
                    <span className="text-white font-medium">${calcPrice}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="99"
                    step="2"
                    value={calcPrice}
                    onChange={(e) => setCalcPrice(Number(e.target.value))}
                    className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                </div>
              </div>

              {/* Outputs display */}
              <div className="border-t border-white/[0.04] pt-3.5 space-y-2 font-mono text-[11px] text-neutral-400">
                <div className="flex justify-between">
                  <span>Gross Revenue:</span>
                  <span className="text-white">${estimatedRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>API Telemetry Costs:</span>
                  <span className="text-red-400">-${estimatedCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-white/[0.02] pt-2 text-xs font-semibold">
                  <span className="text-accent">Net Margin:</span>
                  <span className="text-green-400">${estimatedProfit.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Niche Recommendation Summary */}
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-1.5 text-white">
                <Sparkles className="h-4 w-4 text-accent animate-pulse" /> Research Briefing
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs leading-relaxed text-neutral-300">
              <div className="flex gap-2.5 items-start bg-neutral-950 p-3 rounded-lg border border-white/[0.03]">
                <Info className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <p className="text-[10px] text-neutral-400 leading-normal">
                  Our crawler identified 2,800 active SaaS sites on Twitter with low page speeds. Scaling targeted outbound to 100/day will yield an estimated 8 qualified leads/week.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
