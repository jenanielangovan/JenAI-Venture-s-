"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Sparkles, Mail, Target, ArrowRight, TrendingUp, Calendar } from "lucide-react";

export default function Marketing() {
  const [activeFunnelStage, setActiveFunnelStage] = useState("traffic");

  const funnelStages = [
    { id: "traffic", label: "Cold Traffic", value: "25,000 visitors", conversion: "100%", desc: "Organic X posts, SEO optimization hooks, and Reddit directory backlinks." },
    { id: "leads", label: "AI Scanned Leads", value: "1,200 entries", conversion: "4.8%", desc: "Startups matching automated PageSpeed audit criteria indexed." },
    { id: "outbound", label: "Outbound Dispatches", value: "150 targets", conversion: "12.5%", desc: "Personalized outreach drafts generated and approved by founder." },
    { id: "converted", label: "Paying Retainers", value: "12 agencies", conversion: "8.0%", desc: "Stripe invoice generated and closed-won retainers." }
  ];

  const contentDrafts = [
    { title: "SaaS speed is costing you seed capital", type: "Blog Post", channel: "Medium / SEO", status: "Draft", summary: "Illustrates the exact math of conversions delay drops due to page speeds." },
    { title: "Why YC startups struggle with Core Web Vitals", type: "Newsletter", channel: "Substack", status: "Scheduled", summary: "Weekly analysis of top 50 YC companies web index performance ratings." },
    { title: "Unlocking organic growth with instant audits", type: "Social Script", channel: "Twitter / X", status: "Draft", summary: "Short-form video script illustrating automatic PageSpeed parser code." }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Megaphone className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Growth Hub
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Marketing Campaigns & Funnels</h1>
        <p className="text-xs text-neutral-400">
          Plan organic campaigns, review automated newsletter schedules, and optimize conversion funnels.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Funnel Visualizer */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm">Acquisition Conversion Funnel</CardTitle>
              <CardDescription className="text-xs">Click stages to inspect growth strategies.</CardDescription>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="flex flex-col gap-2.5">
                {funnelStages.map((stage) => {
                  const isActive = activeFunnelStage === stage.id;
                  return (
                    <button
                      key={stage.id}
                      onClick={() => setActiveFunnelStage(stage.id)}
                      className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer text-left ${
                        isActive
                          ? "border-accent bg-accent/[0.03] text-white"
                          : "border-white/5 bg-neutral-950/60 text-neutral-400 hover:border-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Badge variant={isActive ? "accent" : "secondary"} className="h-5 w-5 shrink-0 flex items-center justify-center p-0 rounded-full font-bold">
                          {stage.conversion === "100%" ? "1" : stage.conversion.startsWith("4") ? "2" : stage.conversion.startsWith("1") ? "3" : "4"}
                        </Badge>
                        <div>
                          <p className={`text-xs font-semibold ${isActive ? "text-white" : "text-neutral-300"}`}>{stage.label}</p>
                          <p className="text-[10px] text-neutral-500 mt-0.5">{stage.value}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-white">{stage.conversion}</span>
                        <ArrowRight className="h-4 w-4 text-neutral-600" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Funnel Details Description */}
              <div className="bg-neutral-950 p-4 border border-white/[0.03] rounded-xl text-xs space-y-1.5 min-h-[80px]">
                <h4 className="font-semibold text-white flex items-center gap-1">
                  <Target className="h-3.5 w-3.5 text-accent" /> Strategy Scoping
                </h4>
                <p className="text-[10px] text-neutral-400 leading-relaxed">
                  {funnelStages.find((s) => s.id === activeFunnelStage)?.desc}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content drafts list */}
        <div className="space-y-6">
          <Card className="glass-panel">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Growth Content Scheduler</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              {contentDrafts.map((draft, idx) => (
                <div key={idx} className="bg-neutral-950 border border-white/[0.03] p-3 rounded-lg text-xs space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono text-neutral-500 uppercase">{draft.type} &bull; {draft.channel}</span>
                    <Badge variant={draft.status === "Scheduled" ? "accent" : "secondary"} className="text-[8px]">
                      {draft.status.toUpperCase()}
                    </Badge>
                  </div>
                  <h4 className="font-semibold text-white leading-snug">{draft.title}</h4>
                  <p className="text-[10px] text-neutral-400 leading-normal">{draft.summary}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
