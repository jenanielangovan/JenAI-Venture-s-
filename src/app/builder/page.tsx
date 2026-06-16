"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Hammer, Sparkles, Code, FileText, CheckSquare, Layers, Download, RefreshCw } from "lucide-react";

interface GeneratedAsset {
  title: string;
  type: string;
  content: string;
}

export default function Builder() {
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildStep, setBuildStep] = useState(0);
  const [promptInput, setPromptInput] = useState("Generate an SOP for cold email outreach");
  const [generatedResult, setGeneratedResult] = useState<GeneratedAsset | null>(null);

  const steps = [
    "Understanding generation parameters...",
    "Scanning knowledge base templates...",
    "Drafting structure markdown...",
    "Reviewing safety filters and grammar...",
    "Compiling asset files..."
  ];

  const handleBuild = () => {
    setIsBuilding(true);
    setBuildStep(0);
    setGeneratedResult(null);

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setBuildStep(idx + 1);
        if (idx === steps.length - 1) {
          setTimeout(() => {
            setIsBuilding(false);
            setGeneratedResult({
              title: promptInput.includes("SOP") ? "Standard Operating Procedure: Cold Outbound" : "Strategic Offer Brief",
              type: "sop",
              content: `# COLD OUTBOUND CAMPAIGN PROTOCOL\n\n1. TARGET RESEARCH: Scrape Crunchbase daily for newly funded Seed/Pre-seed SaaS. Target: Founder or Head of Growth.\n\n2. AUDIT COMPILATION: Feed target URL to PageSpeed API. Save JSON report locally.\n\n3. CONTEXT OUTREACH: Dispatch personalized email containing the PageSpeed mobile score. Point out exact optimization deficiencies.\n\n4. CRM RETENTION: If lead replies within 3 days, tag as 'Qualified' in CRM and assign introductory meeting task.`
            });
          }, 800);
        }
      }, (idx + 1) * 800);
    });
  };

  const assets = [
    { title: "Landing Page Template", type: "React Code", size: "45 KB", desc: "Interactive Next.js hero block with Tailwind speed pricing calculator." },
    { title: "Outreach Script Draft", type: "Markdown", size: "12 KB", desc: "Automated cold email outreach drafts with dynamic fields." },
    { title: "Mercury Bank Setup SOP", type: "Standard PDF", size: "1.2 MB", desc: "Detailed step documentation for solo founder banking incorporation." }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Hammer className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Venture Scaffolder
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">AI Asset Builder</h1>
        <p className="text-xs text-neutral-400">
          Scaffold landing page code, compile business SOPs, and draft proposal agreements automatically.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generator console */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm">Venture Generator Console</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="flex gap-2">
                <Input
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="e.g. Generate client landing page layouts..."
                  className="flex-1"
                  disabled={isBuilding}
                />
                <Button variant="accent" onClick={handleBuild} disabled={isBuilding || !promptInput.trim()} className="cursor-pointer gap-1.5">
                  {isBuilding ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                  <span>Generate</span>
                </Button>
              </div>

              {/* Step indicator */}
              {isBuilding && (
                <div className="bg-neutral-950 p-4 border border-white/5 rounded-xl space-y-3">
                  <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono">
                    <span>BUILDING: {steps[buildStep - 1] || "Finalizing..."}</span>
                    <span>{Math.round((buildStep / steps.length) * 100)}%</span>
                  </div>
                  <Progress value={(buildStep / steps.length) * 100} />
                </div>
              )}

              {/* Results display */}
              {generatedResult && (
                <div className="bg-neutral-950 p-5 border border-white/5 rounded-xl space-y-4 font-mono text-[11px] text-neutral-300">
                  <div className="flex justify-between items-center border-b border-white/[0.04] pb-2 text-[10px]">
                    <span className="text-accent font-semibold">{generatedResult.title}</span>
                    <Button variant="ghost" size="sm" className="h-6 gap-1 px-1.5 text-neutral-500 hover:text-white">
                      <Download className="h-3.5 w-3.5" /> Download
                    </Button>
                  </div>
                  <pre className="whitespace-pre-wrap leading-relaxed select-all max-h-80 overflow-y-auto">
                    {generatedResult.content}
                  </pre>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Existing Assets List */}
        <div className="space-y-6">
          <Card className="glass-panel">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Compiled Assets Vault</CardTitle>
              <CardDescription className="text-xs">Export templates to Vercel or local storage.</CardDescription>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              {assets.map((asset, index) => (
                <div key={index} className="flex items-start justify-between gap-4 p-3 bg-neutral-950 border border-white/[0.03] rounded-lg text-xs">
                  <div className="space-y-1">
                    <h4 className="font-semibold text-white">{asset.title}</h4>
                    <p className="text-[10px] text-neutral-500">{asset.type} &bull; {asset.size}</p>
                    <p className="text-[10px] text-neutral-400 mt-1 leading-relaxed">{asset.desc}</p>
                  </div>
                  <Button variant="secondary" size="icon" className="h-8 w-8 shrink-0">
                    <Download className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
