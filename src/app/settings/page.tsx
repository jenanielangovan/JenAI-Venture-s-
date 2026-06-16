"use client";

import React, { useState } from "react";
import { useStore } from "@/store/useStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Settings, Cpu, Shield, Key, EyeOff, Terminal, Sparkles, Layout } from "lucide-react";

export default function SettingsPage() {
  const { preferredProvider, completeOnboarding, founderProfile } = useStore();

  const [openaiKey, setOpenaiKey] = useState("••••••••••••••••••••••••••••");
  const [anthropicKey, setAnthropicKey] = useState("••••••••••••••••••••••••••••");
  const [geminiKey, setGeminiKey] = useState("••••••••••••••••••••••••••••");
  
  const [name, setName] = useState(founderProfile?.name || "Founder");
  const [focus, setFocus] = useState(founderProfile?.focus || "SaaS Micro-products");

  const [provider, setProvider] = useState(preferredProvider);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    completeOnboarding({ name, focus }, [], provider);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const auditLogs = [
    { timestamp: "2026-06-15 18:30:12", action: "API Connection Status check", actor: "System Daemon", status: "SUCCESS" },
    { timestamp: "2026-06-15 17:45:50", action: "Approved StoicSaaS outreach draft", actor: "Marcus Aurelius (Founder)", status: "COMPLETED" },
    { timestamp: "2026-06-15 13:00:22", action: "Instantiated Startup Research Lab", actor: "System Agent Aria", status: "INSTANTIATED" },
    { timestamp: "2026-06-15 06:00:00", action: "Compiled Daily Morning Brief", actor: "System Scheduler", status: "COMPLETED" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Settings className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Configuration Suite
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">System Settings</h1>
        <p className="text-xs text-neutral-400">
          Manage API keys, select neural model route weights, and view sandbox audit logs.
        </p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core Settings Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile & Business Scoping */}
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-1.5 text-white">
                <Layout className="h-4 w-4 text-accent" /> Founder Profile & Scope
              </CardTitle>
              <CardDescription className="text-[10px]">Customize your business focus parameters.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Founder Name</label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Business Focus</label>
                  <Select value={focus} onChange={(e) => setFocus(e.target.value)}>
                    <option value="SaaS Micro-products">SaaS Micro-products</option>
                    <option value="Productized Agencies">Productized Agencies</option>
                    <option value="Content Creation & Prompts">Content Creation & Prompts</option>
                    <option value="AI Consultancies">AI Consultancies</option>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* API Keys Configuration */}
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-1.5 text-white">
                <Key className="h-4 w-4 text-accent" /> LLM API Keys (Demo Encrypted)
              </CardTitle>
              <CardDescription className="text-[10px]">Provide keys for autonomous agent scaling.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-3">
                <div className="flex items-center gap-4 justify-between bg-neutral-950 p-3.5 rounded-lg border border-white/[0.03]">
                  <div className="flex-1 min-w-0 pr-4">
                    <p className="font-semibold text-white">OpenAI API Key</p>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Required for Forge-Builder code exports.</p>
                  </div>
                  <div className="relative w-48 shrink-0">
                    <Input type="password" value={openaiKey} onChange={(e) => setOpenaiKey(e.target.value)} className="pr-8 h-8 text-xs bg-neutral-900 border-none" />
                    <EyeOff className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-500 cursor-pointer" />
                  </div>
                </div>

                <div className="flex items-center gap-4 justify-between bg-neutral-950 p-3.5 rounded-lg border border-white/[0.03]">
                  <div className="flex-1 min-w-0 pr-4">
                    <p className="font-semibold text-white">Anthropic API Key</p>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Used by Aria-Research SWOT scanners.</p>
                  </div>
                  <div className="relative w-48 shrink-0">
                    <Input type="password" value={anthropicKey} onChange={(e) => setAnthropicKey(e.target.value)} className="pr-8 h-8 text-xs bg-neutral-900 border-none" />
                    <EyeOff className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-500 cursor-pointer" />
                  </div>
                </div>

                <div className="flex items-center gap-4 justify-between bg-neutral-950 p-3.5 rounded-lg border border-white/[0.03]">
                  <div className="flex-1 min-w-0 pr-4">
                    <p className="font-semibold text-white">Google Gemini API Key</p>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Required for log audits and summaries.</p>
                  </div>
                  <div className="relative w-48 shrink-0">
                    <Input type="password" value={geminiKey} onChange={(e) => setGeminiKey(e.target.value)} className="pr-8 h-8 text-xs bg-neutral-900 border-none" />
                    <EyeOff className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-500 cursor-pointer" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Neural routing & Logs */}
        <div className="space-y-6">
          {/* Neural model provider weights */}
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-1.5 text-white">
                <Cpu className="h-4 w-4 text-accent" /> Neural Route Scope
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Weight Priority Engine</label>
                <Select value={provider} onChange={(e) => setProvider(e.target.value)}>
                  <option value="Anthropic Claude 3.5 Sonnet">Claude 3.5 Sonnet (Balanced)</option>
                  <option value="OpenAI GPT-4o">GPT-4o (Max Speed)</option>
                  <option value="Google Gemini 1.5 Pro">Gemini 1.5 Pro (Large Logs)</option>
                </Select>
              </div>

              <div className="bg-neutral-950 p-3 rounded-lg border border-white/[0.03]">
                <h4 className="font-semibold text-white text-[11px] flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-accent animate-pulse" /> Sandbox Mode Active
                </h4>
                <p className="text-[10px] text-neutral-500 mt-1 leading-normal">
                  All credits and usage will be deducted from your mock billing allowance. Remaining: $148.20 credits.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* System Audit log list */}
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-1.5 text-white">
                <Terminal className="h-4 w-4 text-accent" /> Activity Audit Logs
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 space-y-2 max-h-48 overflow-y-auto font-mono text-[9px] text-neutral-400">
              {auditLogs.map((log, index) => (
                <div key={index} className="border-b border-white/[0.02] pb-2 last:border-0 last:pb-0">
                  <div className="flex justify-between text-[8px] text-neutral-600">
                    <span>{log.timestamp}</span>
                    <span className="text-accent font-semibold">{log.status}</span>
                  </div>
                  <p className="text-white mt-0.5 leading-normal">{log.action}</p>
                  <p className="text-neutral-500 text-[8px] mt-0.5">Actor: {log.actor}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sticky save actions footer */}
        <div className="lg:col-span-3 flex justify-end gap-3 pt-4 border-t border-white/[0.04]">
          {saved && (
            <span className="text-green-400 text-xs flex items-center gap-1.5">
              ✓ Configuration Saved Successfully
            </span>
          )}
          <Button type="submit" variant="accent" className="cursor-pointer">
            Save System Configurations
          </Button>
        </div>
      </form>
    </div>
  );
}
