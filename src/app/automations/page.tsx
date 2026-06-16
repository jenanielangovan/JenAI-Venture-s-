"use client";

import React from "react";
import { useStore } from "@/store/useStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Cpu, Sparkles, Terminal, Activity, ToggleLeft, ToggleRight, Settings } from "lucide-react";

export default function Automations() {
  const { automations, toggleAutomation } = useStore();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Venture Automations
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Active Automation Pipelines</h1>
        <p className="text-xs text-neutral-400">
          Monitor recurring cron actions, configure event-driven pipelines, and inspect background sync logs.
        </p>
      </div>

      {/* Automations Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipelines List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {automations.map((aut) => {
              const isActive = aut.status === "active";
              
              return (
                <Card key={aut.id} className="glass-panel flex flex-col justify-between h-full">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-mono text-neutral-500 uppercase">Trigger: {aut.trigger}</span>
                      <Badge variant={isActive ? "success" : "secondary"}>
                        {isActive ? "ACTIVE" : "INACTIVE"}
                      </Badge>
                    </div>
                    <CardTitle className="text-sm mt-3 flex items-center justify-between text-white">
                      <span>{aut.name}</span>
                      <button
                        onClick={() => toggleAutomation(aut.id)}
                        className="text-neutral-500 hover:text-white cursor-pointer transition-colors"
                      >
                        {isActive ? (
                          <ToggleRight className="h-6 w-6 text-green-400" />
                        ) : (
                          <ToggleLeft className="h-6 w-6 text-neutral-600" />
                        )}
                      </button>
                    </CardTitle>
                    <CardDescription className="text-[10px] leading-relaxed mt-1">{aut.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-2 pb-4">
                    <div className="border-t border-white/[0.03] pt-3 flex justify-between text-[9px] text-neutral-500 font-mono">
                      <span>Last run: {aut.lastRun}</span>
                      <span className="text-accent">Cron Active</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Logs Console side widget */}
        <div className="space-y-6">
          <Card className="glass-panel">
            <CardHeader className="pb-2 border-b border-white/[0.04]">
              <CardTitle className="text-sm flex items-center gap-1.5 text-white">
                <Terminal className="h-4 w-4 text-accent animate-pulse" /> Background Run Console
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 bg-neutral-950 font-mono text-[9px] text-neutral-400 space-y-2 max-h-80 overflow-y-auto">
              {automations.map((aut) => (
                <div key={aut.id} className="space-y-1">
                  <span className="text-white font-semibold block text-[8px] text-accent uppercase">{aut.name} logs</span>
                  {aut.logs.map((log, lIdx) => (
                    <div key={lIdx} className="flex gap-2">
                      <span className="text-neutral-600">&gt;</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
