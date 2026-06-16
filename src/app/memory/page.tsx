"use client";

import React, { useState } from "react";
import { useStore } from "@/store/useStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Network, Sparkles, Folder, FileText, User, HelpCircle, CheckSquare, Zap, Clock } from "lucide-react";

export default function Memory() {
  const { openInspector } = useStore();
  const [viewMode, setViewMode] = useState<"graph" | "timeline">("graph");
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes = [
    { id: "p1", label: "AI Website Audit", type: "project", x: 190, y: 150, data: { id: "ai-website-audit", name: "AI Website Audit Agency", status: "Active", overview: "An automated agency model that scans client websites, generates detailed PDF performance audits, and sends outreach offers." } },
    { id: "l1", label: "Marcus Aurelius", type: "lead", x: 80, y: 80, data: { id: "l1", name: "Marcus Aurelius", company: "StoicSaaS", email: "marcus@rome.com", stage: "proposal", value: 1200, notes: "Extremely interested in website speed audits for their client landing pages." } },
    { id: "d1", label: "Competitor_SEO_Pricing.pdf", type: "document", x: 300, y: 80, data: { id: "d1", name: "Competitor_SEO_Pricing_Sheet.pdf", size: "2.4 MB", type: "pdf", updatedAt: "2026-06-12", aiSummary: "Compares 5 major SEO agency pricing plans. Highlights that competitors charge average of $150 per audit with manual delivery timelines of 3 days." } },
    { id: "t1", label: "Approve Outreach Copy", type: "task", x: 80, y: 220, data: { id: "t1", title: "Approve Sales Outreach Copy", priority: "high", status: "todo", dueDate: "2026-06-16", description: "Review and approve the personalized email draft generated for SaaS companies." } },
    { id: "d2", label: "Outreach_Email_V1.json", type: "document", x: 300, y: 220, data: { id: "d2", name: "Outreach_Email_Templates_V1.json", size: "45 KB", type: "json", updatedAt: "2026-06-15", aiSummary: "Includes templates for cold outreach targeting SaaS startups. Features dynamic fields for competitor loading speeds." } },
  ];

  const connections = [
    { from: "p1", to: "l1" },
    { from: "p1", to: "d1" },
    { from: "p1", to: "t1" },
    { from: "p1", to: "d2" },
    { from: "l1", to: "t1" }, // Lead linked to approval task
    { from: "d2", to: "t1" }, // Document linked to outreach task
  ];

  const timelineEvents = [
    { date: "Jun 15, 18:09", type: "Deliverable", title: "Outreach Templates Generated", desc: "Scout-Sales compiled email sequence for 15 target founders." },
    { date: "Jun 15, 18:05", type: "Project Scoped", title: "AI Website Audit Initialized", desc: "Venture sandbox compiled and Aria-Research agent booted." },
    { date: "Jun 12, 12:40", type: "Research Scan", title: "Competitor Pricing Vectorized", desc: "Parsed 5 competitor sheets and outline $19 pricing gap." }
  ];

  const handleNodeClick = (node: {
    type: string;
    data: unknown;
  }) => {
    openInspector(
      node.type as "project" | "lead" | "task" | "document" | "invoice" | "memory",
      node.data as Parameters<typeof openInspector>[1]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Network className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Venture Neural Net
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">AI Memory Workspace</h1>
        <p className="text-xs text-neutral-400">
          Visualize relational links between documents, tasks, clients, and active strategic decisions.
        </p>
      </div>

      {/* Toggle View Mode */}
      <div className="flex gap-2 bg-neutral-950 p-2.5 rounded-xl border border-white/5 max-w-xs text-xs">
        <button
          onClick={() => setViewMode("graph")}
          className={`flex-1 py-1 px-3 rounded-lg font-medium transition-all cursor-pointer ${
            viewMode === "graph" ? "bg-accent/15 text-accent border border-accent/20" : "text-neutral-500 hover:text-white"
          }`}
        >
          Relational Graph
        </button>
        <button
          onClick={() => setViewMode("timeline")}
          className={`flex-1 py-1 px-3 rounded-lg font-medium transition-all cursor-pointer ${
            viewMode === "timeline" ? "bg-accent/15 text-accent border border-accent/20" : "text-neutral-500 hover:text-white"
          }`}
        >
          Decisions Chronology
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Memory Visualizer Canvas */}
        <div className="lg:col-span-2">
          <Card className="glass-panel overflow-hidden">
            <CardHeader className="pb-2 border-b border-white/[0.04] bg-neutral-950/20">
              <div className="flex justify-between items-center">
                <CardTitle className="text-xs">Contextual Net Graph</CardTitle>
                <Badge variant="accent" className="text-[9px]">INTERACTIVE SVG</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0 relative flex justify-center bg-neutral-950/40 min-h-[380px]">
              {viewMode === "graph" ? (
                <div className="relative w-full h-[380px] overflow-hidden select-none">
                  <svg className="absolute inset-0 w-full h-full">
                    {/* Render connection paths */}
                    {connections.map((c, idx) => {
                      const fromNode = nodes.find((n) => n.id === c.from);
                      const toNode = nodes.find((n) => n.id === c.to);
                      if (!fromNode || !toNode) return null;
                      
                      const isHighlighted = hoveredNode === fromNode.id || hoveredNode === toNode.id;

                      return (
                        <line
                          key={idx}
                          x1={fromNode.x}
                          y1={fromNode.y}
                          x2={toNode.x}
                          y2={toNode.y}
                          stroke={isHighlighted ? "#d4af37" : "rgba(255,255,255,0.06)"}
                          strokeWidth={isHighlighted ? 1.5 : 1}
                          strokeDasharray={isHighlighted ? "4 4" : "none"}
                          className="transition-all duration-300"
                        />
                      );
                    })}

                    {/* Render nodes */}
                    {nodes.map((node) => {
                      const isProject = node.type === "project";
                      const isLead = node.type === "lead";
                      const isDoc = node.type === "document";
                      const isTask = node.type === "task";

                      const isHovered = hoveredNode === node.id;

                      return (
                        <g
                          key={node.id}
                          transform={`translate(${node.x}, ${node.y})`}
                          className="cursor-pointer group"
                          onMouseEnter={() => setHoveredNode(node.id)}
                          onMouseLeave={() => setHoveredNode(null)}
                          onClick={() => handleNodeClick(node)}
                        >
                          <circle
                            r={isProject ? 22 : 16}
                            fill={isProject ? "rgba(212, 175, 55, 0.15)" : "rgba(255, 255, 255, 0.03)"}
                            stroke={isHovered ? "#d4af37" : isProject ? "rgba(212, 175, 55, 0.4)" : "rgba(255, 255, 255, 0.1)"}
                            strokeWidth={isHovered ? 2 : 1}
                            className="transition-all duration-300"
                          />
                          
                          {/* Text labels */}
                          <text
                            y={isProject ? 34 : 26}
                            textAnchor="middle"
                            fill={isHovered ? "#ffffff" : "#a3a3a3"}
                            fontSize={9}
                            fontWeight={isHovered ? "bold" : "normal"}
                            className="font-mono transition-colors duration-200 pointer-events-none"
                          >
                            {node.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  
                  {/* Floating helpful tooltip */}
                  <div className="absolute bottom-4 left-4 text-[9px] text-neutral-500 font-mono space-y-0.5">
                    <p>&bull; Click node to open in side Inspector</p>
                    <p>&bull; Hover to highlight direct pathways</p>
                  </div>
                </div>
              ) : (
                /* Chronology Timeline view */
                <div className="w-full p-6 space-y-6">
                  <div className="relative border-l border-white/10 ml-3.5 pl-6 space-y-6">
                    {timelineEvents.map((ev, idx) => (
                      <div key={idx} className="relative flex flex-col gap-1 text-xs">
                        <span className="absolute -left-[32.5px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-950 border border-white/10 text-neutral-600">
                          <Clock className="h-2.5 w-2.5 text-accent" />
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-neutral-500 font-mono">{ev.date}</span>
                          <Badge variant="secondary" className="text-[8px]">{ev.type.toUpperCase()}</Badge>
                        </div>
                        <h4 className="font-semibold text-white mt-1">{ev.title}</h4>
                        <p className="text-[10px] text-neutral-400 leading-normal max-w-md">{ev.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Info Node detail */}
        <div className="space-y-6">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm">Venture Vector Indexes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs leading-relaxed text-neutral-300">
              <p className="text-[10px] text-neutral-400">
                JenAI maintains a dynamic semantic relational graph database linking your workspace entities.
              </p>
              
              <div className="bg-neutral-950 p-3.5 rounded-lg border border-white/[0.03] space-y-2">
                <h4 className="font-semibold text-white text-[11px] flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-accent animate-pulse" /> Semantic Synthesis
                </h4>
                <p className="text-[10px] text-neutral-400 leading-relaxed">
                  When you prompt the Executive AI, it references this semantic net graph to establish context dependencies instantly.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
