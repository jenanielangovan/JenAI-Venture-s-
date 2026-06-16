"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { TrendingUp, Send, FileText, Phone, Award, CheckCircle, Sparkles } from "lucide-react";

export default function Sales() {
  const [selectedTemplate, setSelectedTemplate] = useState("outreach");

  const templates = {
    outreach: `Subject: StoicSaaS page speed is losing you customers\n\nHi Marcus,\n\nI noticed StoicSaaS has a mobile load time of 4.5 seconds. For every 1s delay, conversion drops by 7%. We can automatically improve this. Here is a custom speed audit we ran on your landing page...\n\nLet me know if you want the full report.\n\nBest,\nFounder`,
    followup: `Subject: Re: StoicSaaS speed audit report\n\nHi Marcus,\n\nFollowing up to see if you got a chance to review the speed audit. If you are busy, I can have our developer agent directly optimize your bundle size in a pull request.\n\nWould a 10m call tomorrow at 10 AM work?\n\nBest,\nFounder`,
    proposal: `Subject: Speed Audit Retainer Agreement - StoicSaaS\n\nHi Marcus,\n\nHere is the optimization proposal for StoicSaaS:\n- 15 Landing Pages audited/optimized monthly\n- Retainer fee: $1,200/mo\n- Delivery time: Weekly checks\n\nPlease find the Stripe check out link below...`
  };

  const salesActivity = [
    { type: "Call", duration: "12m 45s", subject: "StoicSaaS Speed Audit sync", status: "Success", outcome: "Sent proposal template" },
    { type: "Email Outbound", subject: "Cold pitch speed audit for CloudFlow", status: "Delivered", outcome: "Meeting scheduled" },
    { type: "Proposal Sent", subject: "Stripe invoice generated ($1,200)", status: "Pending", outcome: "Awaiting signature" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Revenue Outbound
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Sales Outbound & Proposals</h1>
        <p className="text-xs text-neutral-400">
          Draft highly-converting cold email scripts, compile pitch proposals, and review audio call logs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pitch templates draft console */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-panel">
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-white/[0.04]">
              <div>
                <CardTitle className="text-sm">Outreach Copywriter</CardTitle>
                <CardDescription className="text-[10px]">Templates optimized by Scout-Sales agent.</CardDescription>
              </div>
              <Select value={selectedTemplate} onChange={(e) => setSelectedTemplate(e.target.value)} className="w-36 text-xs h-7">
                <option value="outreach">Cold Pitch</option>
                <option value="followup">Follow Up</option>
                <option value="proposal">Agreement Offer</option>
              </Select>
            </CardHeader>
            <CardContent className="pt-4 space-y-4 text-xs font-mono">
              <pre className="bg-neutral-950 p-4 border border-white/5 rounded-xl text-neutral-300 leading-relaxed whitespace-pre-wrap select-all max-h-96 overflow-y-auto">
                {templates[selectedTemplate as keyof typeof templates]}
              </pre>
              <div className="flex justify-end gap-2.5">
                <Button variant="ghost" size="sm" className="text-xs">
                  Copy to Clipboard
                </Button>
                <Button variant="accent" size="sm" className="gap-1 text-xs">
                  <Send className="h-3.5 w-3.5" /> Dispatch Outreach
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity & transcription logs */}
        <div className="space-y-6">
          {/* Call logs feed */}
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-1.5 text-white">
                <Phone className="h-4 w-4 text-accent" /> Call Record Logs
              </CardTitle>
              <CardDescription className="text-[10px]">Parsed audio transcript summary.</CardDescription>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              {salesActivity.map((act, idx) => (
                <div key={idx} className="bg-neutral-950 border border-white/[0.03] p-3 rounded-lg text-xs space-y-1">
                  <div className="flex justify-between items-center text-[9px] text-neutral-500 font-mono">
                    <span>{act.type.toUpperCase()}</span>
                    <span className="text-green-400 font-semibold">{act.status}</span>
                  </div>
                  <h4 className="font-semibold text-white mt-1 leading-snug">{act.subject}</h4>
                  <p className="text-[10px] text-neutral-400 mt-1 leading-normal italic">{act.outcome}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Sales Advice */}
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-1.5 text-white">
                <Sparkles className="h-4 w-4 text-accent animate-pulse" /> Outbound Recommendation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs leading-relaxed text-neutral-300">
              <div className="flex gap-2.5 items-start bg-neutral-950 p-3 rounded-lg border border-white/[0.03]">
                <Award className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <p className="text-[10px] text-neutral-400 leading-normal">
                  StoicSaaS opened our email 3 times. Triggering the Follow-Up template now will yield a 60% probability of booking an introductory call.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
