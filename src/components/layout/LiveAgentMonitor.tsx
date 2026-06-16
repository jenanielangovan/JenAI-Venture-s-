"use client";

import React, { useState } from "react";
import { useStore } from "@/store/useStore";
import { Terminal, Cpu, MemoryStick, Database, Activity, Sparkles, ChevronDown, ChevronUp, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

export function LiveAgentMonitor() {
  const { agentMonitor, executiveAIState } = useStore();
  const [expanded, setExpanded] = useState(false);

  const isExecuting = executiveAIState.isExecuting;

  return (
    <div
      className={cn(
        "fixed bottom-6 left-6 z-40 w-80 rounded-xl border border-white/10 bg-[#09090b]/90 backdrop-blur-md text-foreground shadow-2xl transition-all duration-300",
        expanded ? "max-h-[360px]" : "max-h-12 overflow-hidden"
      )}
    >
      {/* Header bar */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex h-12 w-full items-center justify-between px-4 text-xs font-semibold cursor-pointer border-b border-white/[0.04]"
      >
        <div className="flex items-center gap-2">
          <Activity className={cn("h-4 w-4 text-green-400", isExecuting && "animate-pulse")} />
          <span className="text-white">Live Agent Monitor</span>
          {isExecuting && (
            <span className="inline-flex h-2 w-2 rounded-full bg-green-500 animate-ping"></span>
          )}
        </div>
        <div className="flex items-center gap-2 text-neutral-500">
          <span className="text-[10px] uppercase font-mono">{agentMonitor.activeAgent}</span>
          {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </div>
      </button>

      {/* Expanded Content */}
      <div className="p-4 space-y-4 overflow-y-auto max-h-[300px]">
        {/* Core Task Indicator */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] text-neutral-500">
            <span>ACTIVE AGENT</span>
            <span className="text-accent font-semibold">{agentMonitor.activeAgent}</span>
          </div>
          <p className="text-xs text-white font-medium leading-relaxed">
            {agentMonitor.currentTask}
          </p>
        </div>

        {/* Telemetry telemetry grid */}
        <div className="grid grid-cols-3 gap-2 bg-neutral-950/60 p-2.5 rounded-lg border border-white/[0.03]">
          <div className="text-center space-y-1">
            <div className="flex items-center justify-center gap-1 text-[9px] text-neutral-500">
              <Cpu className="h-3 w-3" />
              <span>CPU</span>
            </div>
            <p className="text-xs font-semibold text-white">{agentMonitor.cpuUsage}%</p>
          </div>
          <div className="text-center space-y-1">
            <div className="flex items-center justify-center gap-1 text-[9px] text-neutral-500">
              <MemoryStick className="h-3 w-3" />
              <span>RAM</span>
            </div>
            <p className="text-xs font-semibold text-white">{(agentMonitor.memUsage / 1024).toFixed(1)} GB</p>
          </div>
          <div className="text-center space-y-1">
            <div className="flex items-center justify-center gap-1 text-[9px] text-neutral-500">
              <Database className="h-3 w-3" />
              <span>TOKENS</span>
            </div>
            <p className="text-xs font-semibold text-white">{(agentMonitor.tokensUsed / 1000).toFixed(0)}k</p>
          </div>
        </div>

        {/* Telemetry info stack */}
        <div className="space-y-2 text-[11px] text-neutral-400">
          <div className="flex justify-between">
            <span className="text-neutral-500">Queue Position:</span>
            <span className="text-white">#{agentMonitor.queuePosition} in queue</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Est. Completion:</span>
            <span className="text-white">{agentMonitor.estimatedCompletion}</span>
          </div>
          <div className="flex flex-col gap-0.5 border-t border-white/[0.04] pt-2">
            <span className="text-[10px] text-neutral-500">LAST ACTION</span>
            <span className="text-white text-[10px] leading-relaxed truncate">
              {agentMonitor.lastCompletedAction}
            </span>
          </div>
        </div>

        {/* Simulation Trigger (Visible in demo only) */}
        <div className="flex gap-2 border-t border-white/[0.04] pt-3">
          <div className="w-full flex items-center justify-center text-[9px] text-neutral-600 font-mono gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></span>
            Syncing telemetry...
          </div>
        </div>
      </div>
    </div>
  );
}
