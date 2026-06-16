"use client";

import React from "react";
import { useStore } from "@/store/useStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Search, Plus, Sparkles, UserPlus } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function CRM() {
  const { leads, openInspector, projects } = useStore();

  const stages = [
    { id: "lead", label: "Lead Pipeline" },
    { id: "qualified", label: "Qualified Deal" },
    { id: "meeting", label: "Scheduled Meeting" },
    { id: "proposal", label: "Proposal Sent" },
    { id: "won", label: "Closed Won" }
  ];

  const getLeadsInStage = (stageId: string) => {
    return leads.filter((l) => l.stage === stageId);
  };

  const getProjectName = (projId: string) => {
    return projects.find((p) => p.id === projId)?.name || "General";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-accent" />
            <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
              Deal Board
            </span>
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">Customer Relationship Pipeline</h1>
          <p className="text-xs text-neutral-400">
            Track customer deal stages, review AI outreach suggestions, and inspect client histories.
          </p>
        </div>
      </div>

      {/* Pipeline Board */}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
        {stages.map((stage) => {
          const stageLeads = getLeadsInStage(stage.id);
          
          return (
            <div key={stage.id} className="w-72 shrink-0 space-y-3">
              {/* Column Header */}
              <div className="flex items-center justify-between border-b border-white/[0.04] pb-2 text-xs">
                <span className="font-semibold text-white truncate">{stage.label}</span>
                <span className="bg-neutral-900 border border-white/5 text-neutral-400 px-1.5 py-0.2 rounded font-semibold text-[10px]">
                  {stageLeads.length}
                </span>
              </div>

              {/* Cards wrapper */}
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {stageLeads.length > 0 ? (
                  stageLeads.map((lead) => (
                    <Card
                      key={lead.id}
                      onClick={() => openInspector("lead", lead)}
                      className="border border-white/5 bg-neutral-900/60 p-3.5 hover:border-white/10 transition-all cursor-pointer text-xs space-y-2.5"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div className="min-w-0">
                          <h4 className="font-semibold text-white truncate">{lead.name}</h4>
                          <p className="text-[9px] text-neutral-500 mt-0.5 truncate">{lead.company}</p>
                        </div>
                        {lead.aiSuggestion && (
                          <span title="AI Suggestion Available" className="shrink-0">
                            <Sparkles className="h-3.5 w-3.5 text-accent animate-pulse" />
                          </span>
                        )}
                      </div>

                      <div className="flex justify-between items-center text-[10px] pt-2 border-t border-white/[0.02] text-neutral-400 font-mono">
                        <span className="font-semibold text-white">{formatCurrency(lead.value)}</span>
                        <span>{lead.lastContact}</span>
                      </div>

                      <p className="text-[9px] text-neutral-500 truncate mt-1">Niche: {getProjectName(lead.projectId)}</p>
                    </Card>
                  ))
                ) : (
                  <div className="border border-dashed border-white/5 rounded-xl py-8 text-center text-[10px] text-neutral-600">
                    Empty Stage
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
