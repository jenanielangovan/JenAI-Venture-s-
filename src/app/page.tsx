"use client";

import React from "react";
import { useStore } from "@/store/useStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Sparkles,
  Calendar,
  ArrowRight,
  TrendingUp,
  Cpu,
  CheckCircle,
  FileCode,
  Users,
  Briefcase,
  AlertTriangle,
  Play,
  RotateCcw,
  ExternalLink,
  CheckSquare
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import Link from "next/link";

export default function Dashboard() {
  const {
    founderProfile,
    projects,
    tasks,
    leads,
    approvals,
    notifications,
    financials,
    agentMonitor,
    approveRequest,
    rejectRequest,
    setActiveProjectId,
    openInspector
  } = useStore();

  const name = founderProfile?.name || "Founder";
  const focus = founderProfile?.focus || "SaaS Micro-products";
  
  const pendingApprovals = approvals.filter((a) => a.status === "pending");
  const activeJobsCount = projects.filter((p) => p.status === "Active" || p.status === "Researching").length;

  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? "Good morning" : currentHour < 18 ? "Good afternoon" : "Good evening";

  // Scored priority tasks for the brief
  const activeTasks = tasks.filter((t) => t.status !== "done").slice(0, 3);
  const todaysMeetings = [
    { time: "10:00 AM", title: "StoicSaaS Speed Audit Review", attendee: "Marcus Aurelius" },
    { time: "02:30 PM", title: "Dave Chen Partnership sync", attendee: "Dave Chen" }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome & Daily Brief Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-linear-to-r from-neutral-950 via-neutral-900 to-neutral-950 border border-white/5 rounded-2xl p-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
              Mission Control Active
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            {greeting}, {name}
          </h1>
          <p className="text-xs text-neutral-400">
            Workspace scoped to <span className="text-white font-medium">{focus}</span>. AI agents are currently executing {activeJobsCount} background jobs.
          </p>
        </div>

        {/* Daily Brief Widget */}
        <div className="md:w-96 rounded-xl border border-white/5 bg-neutral-950/80 p-4 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-white flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Morning Briefing
            </h4>
            <Badge variant="secondary" className="text-[9px]">Demo Brief</Badge>
          </div>
          <p className="text-neutral-400 text-[11px] leading-relaxed">
            You have <span className="text-white font-medium">{pendingApprovals.length} approvals</span> pending. 
            Aria-Research finished competitor sheets, Scout-Sales reports <span className="text-green-400 font-medium">1 lead replied</span>. 
            Stripe auto-payout of <span className="text-green-400 font-medium">$8,200 MRR</span> is processing.
          </p>
        </div>
      </div>

      {/* Grid: Financials & AI Status */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* KPI Cards */}
        <Card className="glass-panel">
          <CardContent className="p-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-semibold text-neutral-500 uppercase">Demo ARR</span>
              <Badge variant="success" className="text-[9px] font-bold">+18%</Badge>
            </div>
            <p className="text-2xl font-semibold text-white tracking-tight">
              ${financials.revenue.toLocaleString()}
            </p>
            <p className="text-[10px] text-neutral-500 leading-normal">
              Based on live active SaaS payouts (Stripe Demo).
            </p>
          </CardContent>
        </Card>

        <Card className="glass-panel">
          <CardContent className="p-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-semibold text-neutral-500 uppercase">Demo MRR</span>
              <Badge variant="accent" className="text-[9px]">Calculated</Badge>
            </div>
            <p className="text-2xl font-semibold text-white tracking-tight">
              $8,200
            </p>
            <p className="text-[10px] text-neutral-500 leading-normal">
              AI Resume Studio monthly subscription baseline.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-panel">
          <CardContent className="p-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-semibold text-neutral-500 uppercase">Niche Opp Score</span>
              <Badge variant="accent" className="text-[9px]">Peak 94</Badge>
            </div>
            <p className="text-2xl font-semibold text-white tracking-tight">
              94<span className="text-neutral-500 text-xs">/100</span>
            </p>
            <p className="text-[10px] text-neutral-500 leading-normal">
              Calculated by Aria based on search density index.
            </p>
          </CardContent>
        </Card>

        <Card className="glass-panel">
          <CardContent className="p-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-semibold text-neutral-500 uppercase">Agent Status</span>
              <span className="h-2 w-2 rounded-full bg-green-500 pulse-glow-green"></span>
            </div>
            <p className="text-lg font-semibold text-white tracking-tight">
              {agentMonitor.activeAgent} Running
            </p>
            <p className="text-[10px] text-neutral-500 leading-normal truncate">
              Task: {agentMonitor.currentTask}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Row: Chart & Approvals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <Card className="lg:col-span-2 glass-panel flex flex-col">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-sm">Revenue Operations</CardTitle>
                <CardDescription className="text-xs">Demo growth vectors for active ventures</CardDescription>
              </div>
              <Badge variant="secondary" className="text-[9px]">Interactive Chart</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex-1 min-h-[200px] h-60 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={financials.mrrTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4af37" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#d4af37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0c0c0f", borderColor: "rgba(255,255,255,0.1)", borderRadius: "8px" }}
                  labelStyle={{ color: "#a3a3a3", fontSize: "11px" }}
                  itemStyle={{ color: "#fff", fontSize: "11px" }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#d4af37" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" name="Gross Revenue" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Founder Approvals Center */}
        <Card className="glass-panel flex flex-col">
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-sm">Approvals Queue</CardTitle>
                <CardDescription className="text-xs">Autonomous actions requiring authorization</CardDescription>
              </div>
              {pendingApprovals.length > 0 && (
                <Badge variant="warning" className="text-[9px] pulse-glow-amber">
                  {pendingApprovals.length} Request
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto space-y-3 p-4">
            {pendingApprovals.length > 0 ? (
              pendingApprovals.map((req) => (
                <div key={req.id} className="border border-white/5 bg-neutral-950 p-3 rounded-lg flex flex-col gap-2.5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono text-neutral-500 uppercase">{req.type} action</span>
                      <span className="text-[9px] text-neutral-600">Pending approval</span>
                    </div>
                    <h4 className="text-xs font-semibold text-white mt-1 leading-snug">{req.title}</h4>
                    <p className="text-[10px] text-neutral-400 mt-1 leading-normal truncate">{req.description}</p>
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button variant="ghost" size="sm" className="text-[10px] h-7 px-2.5" onClick={() => rejectRequest(req.id)}>
                      Reject
                    </Button>
                    <Button variant="accent" size="sm" className="text-[10px] h-7 px-2.5" onClick={() => approveRequest(req.id)}>
                      Approve & Execute
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full py-10 text-center">
                <CheckCircle className="h-6 w-6 text-green-500 mb-2" />
                <p className="text-xs text-neutral-300 font-medium">All tasks approved</p>
                <p className="text-[10px] text-neutral-500 mt-1">AI agents are executing scheduled automations.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Row: Active Projects Catalog & Quick Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Projects Status */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-accent" />
              Active Operations
            </h3>
            <Link href="/projects" className="text-xs text-accent hover:underline flex items-center gap-1">
              View All Projects <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.slice(0, 2).map((proj) => (
              <Card key={proj.id} className="glass-panel glass-panel-hover flex flex-col h-full justify-between">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <Badge variant={proj.status === "Completed" ? "success" : proj.status === "Researching" ? "secondary" : "accent"}>
                      {proj.status.toUpperCase()}
                    </Badge>
                    <span className="text-[10px] text-neutral-500 font-mono font-medium">{proj.revenue}</span>
                  </div>
                  <CardTitle className="text-sm mt-2">{proj.name}</CardTitle>
                  <CardDescription className="text-[10px] line-clamp-2 mt-1 leading-normal">{proj.overview}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 pb-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-neutral-500">
                      <span>Launch Checklist</span>
                      <span>{proj.progress}%</span>
                    </div>
                    <Progress value={proj.progress} />
                  </div>
                  <div className="flex gap-1.5 flex-wrap">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="text-[9px] bg-white/5 border border-white/5 text-neutral-400 px-1.5 py-0.2 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button
                    variant="secondary"
                    className="w-full text-xs h-8"
                    onClick={() => {
                      setActiveProjectId(proj.id);
                    }}
                  >
                    <Link href={`/projects/${proj.id}`} className="w-full flex items-center justify-center gap-1">
                      Manage Workspace <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Launch & Briefing */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Calendar className="h-4 w-4 text-accent" />
            Agenda & Actions
          </h3>
          <Card className="glass-panel">
            <CardContent className="p-4 space-y-4">
              {/* Actions Grid */}
              <div className="grid grid-cols-2 gap-2 text-center">
                <Link href="/executive-ai" className="bg-neutral-900 hover:bg-neutral-800 border border-white/5 hover:border-white/10 p-2.5 rounded-lg flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer text-xs">
                  <Sparkles className="h-4 w-4 text-accent" />
                  <span className="text-[10px] font-medium text-white">Ask JenAI</span>
                </Link>
                <Link href="/tasks" className="bg-neutral-900 hover:bg-neutral-800 border border-white/5 hover:border-white/10 p-2.5 rounded-lg flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer text-xs">
                  <CheckSquare className="h-4 w-4 text-accent" />
                  <span className="text-[10px] font-medium text-white">Task Board</span>
                </Link>
              </div>

              {/* Today Calendar list */}
              <div className="space-y-2 border-t border-white/[0.04] pt-3">
                <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Meetings Calendar</span>
                <div className="space-y-2">
                  {todaysMeetings.map((meet, index) => (
                    <div key={index} className="flex gap-3 justify-between items-center text-xs bg-neutral-950 p-2 rounded-lg border border-white/[0.03]">
                      <div>
                        <p className="font-semibold text-white">{meet.title}</p>
                        <p className="text-[10px] text-neutral-500 mt-0.5">Attendee: {meet.attendee}</p>
                      </div>
                      <span className="text-[9px] font-mono text-accent bg-accent/10 border border-accent/15 px-1.5 py-0.5 rounded">{meet.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
