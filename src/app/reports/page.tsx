"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileBarChart, Sparkles, FileText, Download, Clock, Check } from "lucide-react";

export default function Reports() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const reports = [
    {
      id: "rep1",
      title: "Daily Morning Brief",
      date: "Today, 6:00 AM",
      desc: "Financial snapshot, calendar agenda, task checklists, and outreach feedback metrics compiled automatically.",
      summary: "StoicSaaS opened emails. Outbound speed is nominal. Cash reserves auto-reconciled."
    },
    {
      id: "rep2",
      title: "Weekly Niche SEO Performance Audit",
      date: "Jun 12, 2026",
      desc: "Aggregated speed indexing scorecards for SaaS sites and SEO keyword density opportunities report.",
      summary: "Niche opportunity score reached peak 94. 12 target agencies resolved. Competitive positioning is strong."
    },
    {
      id: "rep3",
      title: "Monthly Revenue & Telemetry Review",
      date: "May 31, 2026",
      desc: "Stripe payout records matching compute hosting expenses. Projects ARR growth metrics graphs compilation.",
      summary: "AI Resume Studio crossed $8k recurring revenue. Telemetry efficiency: 71% net yield."
    }
  ];

  const handleDownload = (id: string) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <FileBarChart className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Venture Audits
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Audit Summaries & AI Reports</h1>
        <p className="text-xs text-neutral-400">
          Access automated digests, view weekly SEO scores, and compile PDF briefings.
        </p>
      </div>

      {/* Reports Catalog */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((rep) => {
          const isCompiling = downloadingId === rep.id;
          
          return (
            <Card key={rep.id} className="glass-panel flex flex-col justify-between">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-1.5 text-neutral-500 font-mono text-[10px]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{rep.date}</span>
                  </div>
                  <Badge variant="accent" className="text-[9px]">AI COMPILED</Badge>
                </div>
                <CardTitle className="text-sm mt-3 flex items-center gap-1.5 text-white">
                  <FileText className="h-4 w-4 text-accent" />
                  {rep.title}
                </CardTitle>
                <CardDescription className="text-[10px] leading-relaxed mt-1">{rep.desc}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pb-4">
                <div className="bg-neutral-950 p-3.5 border border-white/[0.03] rounded-lg text-xs space-y-1.5">
                  <span className="text-[9px] font-semibold text-accent uppercase tracking-wider block">AI Key Summary</span>
                  <p className="text-[10px] text-neutral-400 leading-normal">{rep.summary}</p>
                </div>

                <Button
                  variant="secondary"
                  className="w-full text-xs h-8 cursor-pointer gap-1.5"
                  onClick={() => handleDownload(rep.id)}
                  disabled={isCompiling}
                >
                  {isCompiling ? (
                    <>
                      <Check className="h-4 w-4 text-green-400" />
                      <span>PDF Brief Compiled</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" />
                      <span>Compile PDF Summary</span>
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
