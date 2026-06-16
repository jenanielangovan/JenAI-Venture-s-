"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Folder,
  Layers,
  CheckSquare,
  Sparkles,
  UserCheck,
  FileText,
  Calendar,
  DollarSign,
  Settings,
  ArrowLeft,
  ChevronRight,
  Plus,
  Zap,
  Kanban,
  FileCode,
  Users
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function ProjectDetail() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  const { projects, tasks, leads, documents, approvals, openInspector, addTask, updateTaskStatus } = useStore();

  const project = projects.find((p) => p.id === projectId) || projects[0];
  const [activeTab, setActiveTab] = useState<"overview" | "strategy" | "assets" | "tasks" | "leads" | "docs">("overview");

  // Scope project-specific items
  const projectTasks = tasks.filter((t) => t.projectId === projectId);
  const projectLeads = leads.filter((l) => l.projectId === projectId);
  const projectDocs = documents.filter((d) => d.projectId === projectId);
  const projectApprovals = approvals.filter((a) => a.projectId === projectId);

  const todoTasks = projectTasks.filter((t) => t.status === "todo");
  const inProgressTasks = projectTasks.filter((t) => t.status === "in-progress");
  const doneTasks = projectTasks.filter((t) => t.status === "done" || t.status === "review");

  // Task creation quick action
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    addTask({
      projectId,
      title: newTaskTitle,
      description: "Custom user task created on board.",
      status: "todo",
      priority: "medium",
      dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 days from now
    });
    setNewTaskTitle("");
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Folder },
    { id: "strategy", label: "Strategy & Pitch", icon: Sparkles },
    { id: "assets", label: "Generated Assets", icon: Zap },
    { id: "tasks", label: "Task Board", icon: CheckSquare },
    { id: "leads", label: "CRM Leads", icon: Users },
    { id: "docs", label: "Documents", icon: FileText }
  ] as const;

  return (
    <div className="space-y-6">
      {/* Back button & Breadcrumb */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => router.push("/projects")} className="h-8 p-1 text-neutral-400 hover:text-white cursor-pointer">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-mono">
          <span>Projects</span>
          <ChevronRight className="h-3 w-3" />
          <span className="text-white">{project.name}</span>
        </div>
      </div>

      {/* Project Banner Card */}
      <div className="bg-linear-to-r from-neutral-950 via-neutral-900 to-neutral-950 border border-white/5 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-3 flex-1">
          <div className="flex items-center gap-3">
            <Badge variant={project.status === "Completed" ? "success" : project.status === "Researching" ? "secondary" : "accent"}>
              {project.status.toUpperCase()}
            </Badge>
            <span className="text-xs text-neutral-400 font-mono">Scope active: {project.revenue}</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">{project.name}</h1>
          <p className="text-xs text-neutral-400 leading-relaxed max-w-xl">
            {project.overview}
          </p>
        </div>

        {/* Status widget box */}
        <div className="w-full md:w-56 bg-neutral-950 border border-white/5 p-4 rounded-xl space-y-3 shrink-0 text-xs">
          <div className="flex justify-between text-[10px] text-neutral-500 uppercase font-mono">
            <span>Progress Matrix</span>
            <span>{project.progress}%</span>
          </div>
          <Progress value={project.progress} />
          
          <div className="border-t border-white/[0.04] pt-2.5 space-y-1">
            <span className="text-[9px] text-neutral-500 font-mono block">RUNNING AGENTS</span>
            <div className="flex gap-1.5 flex-wrap">
              {project.assignedAgents.map((ag) => (
                <span key={ag} className="text-[9px] bg-accent/10 border border-accent/15 text-accent px-1.5 rounded-md font-mono">
                  {ag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 border-b border-white/[0.04] overflow-x-auto whitespace-nowrap">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-medium border-b-2 transition-all cursor-pointer ${
                isActive
                  ? "border-accent text-white"
                  : "border-transparent text-neutral-500 hover:text-neutral-300"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Tab Layout content */}
      <div className="space-y-6">
        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <Card className="glass-panel">
                <CardHeader>
                  <CardTitle className="text-sm">Venture Objective & Strategy</CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-neutral-300 leading-relaxed space-y-4">
                  <p>{project.overview}</p>
                  <div className="bg-neutral-950 p-4 border border-white/[0.03] rounded-lg">
                    <h4 className="font-semibold text-white mb-2 flex items-center gap-1.5">
                      <Zap className="h-3.5 w-3.5 text-accent" /> GTM Growth Formula
                    </h4>
                    <p className="text-[11px] text-neutral-400 leading-relaxed">{project.strategy}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Running checklist / clearances */}
              <Card className="glass-panel">
                <CardHeader>
                  <CardTitle className="text-sm">Pending Clearances</CardTitle>
                  <CardDescription className="text-xs">AI pipeline runs awaiting authorization</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {projectApprovals.length > 0 ? (
                    projectApprovals.map((req) => (
                      <div key={req.id} className="bg-neutral-950 border border-white/5 p-3.5 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                        <div>
                          <h4 className="font-semibold text-white">{req.title}</h4>
                          <p className="text-[10px] text-neutral-500 mt-1 leading-normal">{req.description}</p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <Button variant="ghost" size="sm" className="text-[10px] h-7 px-2.5" onClick={() => openInspector("task", req)}>
                            Inspect Draft
                          </Button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-neutral-500 text-xs py-2">No pending founder clearances required for this project.</p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar widgets */}
            <div className="space-y-6">
              <Card className="glass-panel">
                <CardHeader>
                  <CardTitle className="text-sm">Operational Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-xs">
                  <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                    <span className="text-neutral-500">Gross Monthly Revenue</span>
                    <span className="font-semibold text-white font-mono">{project.revenue}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                    <span className="text-neutral-500">Milestones Done</span>
                    <span className="font-semibold text-white">{projectTasks.filter(t=>t.status==='done').length} of {projectTasks.length}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                    <span className="text-neutral-500">Assigned CRM Leads</span>
                    <span className="font-semibold text-white">{projectLeads.length} leads</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* TAB 2: STRATEGY & PITCH */}
        {activeTab === "strategy" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2 glass-panel">
              <CardHeader>
                <CardTitle className="text-sm">Strategic Execution Document</CardTitle>
                <CardDescription className="text-xs">Generated by Aria-Research and updated continuously.</CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-neutral-300 leading-relaxed space-y-4 font-mono select-all p-6 bg-neutral-950 border border-white/[0.03] rounded-lg">
                <p className="text-accent font-semibold"># EXECUTIVE BRIEF: {project.name.toUpperCase()}</p>
                <p>1. TARGET VALUE PROPOSITION: Deliver instant, premium web speed and SEO reports compiled automatically inside Next.js using API scrapers, coupled with direct outreach scripts.</p>
                <p>2. ACQUISITION PLAN: Identify YC-funded startups, micro-SaaS builders, and digital agency landing pages. Run automated audits, then dispatch cold personalized Twitter messages and Gmail offers containing snippet links.</p>
                <p>3. UNIT ECONOMICS: $19 per individual speed report (automated, $0 unit cost) or $99/mo for weekly automated SEO checking retainers. Est margins: &gt;97%.</p>
              </CardContent>
            </Card>

            <Card className="glass-panel">
              <CardHeader>
                <CardTitle className="text-sm">AI SWOT Assessment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-xs">
                <div className="space-y-1">
                  <span className="font-semibold text-green-400">STRENGTHS</span>
                  <p className="text-[10px] text-neutral-400 leading-normal">Zero delivery costs; highly personalized initial pitches increase response rates.</p>
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-red-400">WEAKNESSES</span>
                  <p className="text-[10px] text-neutral-400 leading-normal">Relies on PageSpeed API limits; cold emails face deliverability filters.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 3: ASSETS */}
        {activeTab === "assets" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest">Generated Files & Previews</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card className="glass-panel">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs flex items-center gap-1.5 text-white">
                      <FileCode className="h-4 w-4 text-accent" /> Landing_Page_Code.json
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-[10px] text-neutral-400 leading-normal">
                    Fully scaffolded Next.js Hero layout, custom pricing blocks, Stripe integration webhooks. Pushed to release branch.
                  </CardContent>
                </Card>
                <Card className="glass-panel">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs flex items-center gap-1.5 text-white">
                      <FileText className="h-4 w-4 text-accent" /> Outreach_Script_Marcus.txt
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-[10px] text-neutral-400 leading-normal">
                    Custom email draft targeting Marcus Aurelius (StoicSaaS), pointing out a 4.5s speed delay and offering a speed fixing checklist.
                  </CardContent>
                </Card>
              </div>
            </div>
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle className="text-sm">Instantiate Sandbox Code</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <p className="text-[10px] text-neutral-400 leading-normal">
                  Deploy live code templates automatically to Vercel or GitHub repository using one-click connections.
                </p>
                <Button variant="accent" className="w-full text-xs h-8">
                  Deploy Branch to Production
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 4: TASK BOARD */}
        {activeTab === "tasks" && (
          <div className="space-y-4">
            {/* Quick Task Creation Form */}
            <form onSubmit={handleAddTask} className="flex gap-2 max-w-md bg-neutral-950 p-2 border border-white/5 rounded-xl">
              <input
                required
                type="text"
                placeholder="Add milestone task..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="flex-1 bg-transparent px-3 text-xs text-white border-none outline-none focus:ring-0 focus:outline-none"
              />
              <Button type="submit" variant="primary" size="sm" className="text-xs h-7 px-3.5">
                Add
              </Button>
            </form>

            {/* Kanban Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Column 1: TODO */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/[0.04] pb-2 text-xs">
                  <span className="font-semibold text-white flex items-center gap-1.5">
                    To Do ({todoTasks.length})
                  </span>
                </div>
                <div className="space-y-3">
                  {todoTasks.map((t) => (
                    <Card
                      key={t.id}
                      onClick={() => openInspector("task", t)}
                      className="border border-white/5 bg-neutral-900/60 p-3 hover:border-white/10 transition-colors cursor-pointer text-xs space-y-2.5"
                    >
                      <h4 className="font-medium text-white leading-normal">{t.title}</h4>
                      <div className="flex justify-between items-center text-[9px] text-neutral-500">
                        <span>Due {t.dueDate}</span>
                        <Badge variant={t.priority === "high" ? "danger" : t.priority === "medium" ? "warning" : "secondary"}>
                          {t.priority}
                        </Badge>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Column 2: IN PROGRESS */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/[0.04] pb-2 text-xs">
                  <span className="font-semibold text-white flex items-center gap-1.5">
                    In Progress ({inProgressTasks.length})
                  </span>
                </div>
                <div className="space-y-3">
                  {inProgressTasks.map((t) => (
                    <Card
                      key={t.id}
                      onClick={() => openInspector("task", t)}
                      className="border border-white/5 bg-neutral-900/60 p-3 hover:border-white/10 transition-colors cursor-pointer text-xs space-y-2.5"
                    >
                      <h4 className="font-medium text-white leading-normal">{t.title}</h4>
                      <div className="flex justify-between items-center text-[9px] text-neutral-500">
                        <span>Due {t.dueDate}</span>
                        <Badge variant={t.priority === "high" ? "danger" : t.priority === "medium" ? "warning" : "secondary"}>
                          {t.priority}
                        </Badge>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Column 3: DONE */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/[0.04] pb-2 text-xs">
                  <span className="font-semibold text-white flex items-center gap-1.5">
                    Completed ({doneTasks.length})
                  </span>
                </div>
                <div className="space-y-3">
                  {doneTasks.map((t) => (
                    <Card
                      key={t.id}
                      onClick={() => openInspector("task", t)}
                      className="border border-white/5 bg-neutral-900/60 p-3 opacity-60 hover:opacity-85 transition-opacity cursor-pointer text-xs space-y-2.5"
                    >
                      <h4 className="font-medium text-white line-through leading-normal">{t.title}</h4>
                      <div className="flex justify-between items-center text-[9px] text-neutral-500">
                        <span>Done</span>
                        <span className="text-[9px] bg-green-950 text-green-400 px-1.5 py-0.2 rounded">Complete</span>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: CRM LEADS */}
        {activeTab === "leads" && (
          <div className="border border-white/5 bg-neutral-950/60 rounded-xl overflow-hidden text-xs">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/5 bg-neutral-950 text-neutral-500 font-semibold uppercase tracking-wider text-[9px]">
                  <th className="p-4">Lead Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Company</th>
                  <th className="p-4">Stage</th>
                  <th className="p-4">Deal Value</th>
                  <th className="p-4">Last Contact</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.03]">
                {projectLeads.map((l) => (
                  <tr key={l.id} className="hover:bg-white/[0.01] transition-colors">
                    <td className="p-4 font-semibold text-white">{l.name}</td>
                    <td className="p-4 text-neutral-400">{l.email}</td>
                    <td className="p-4 text-white font-medium">{l.company}</td>
                    <td className="p-4">
                      <Badge variant={l.stage === "won" ? "success" : l.stage === "lost" ? "danger" : l.stage === "proposal" ? "warning" : "secondary"}>
                        {l.stage.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="p-4 font-mono font-medium text-white">{formatCurrency(l.value)}</td>
                    <td className="p-4 text-neutral-500">{l.lastContact}</td>
                    <td className="p-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs text-accent cursor-pointer"
                        onClick={() => openInspector("lead", l)}
                      >
                        Inspect
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 6: DOCUMENTS */}
        {activeTab === "docs" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projectDocs.map((doc) => (
              <Card
                key={doc.id}
                onClick={() => openInspector("document", doc)}
                className="glass-panel glass-panel-hover cursor-pointer p-4 flex justify-between gap-4 text-xs"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <h4 className="font-semibold text-white truncate">{doc.name}</h4>
                  <p className="text-[10px] text-neutral-500">Size {doc.size} &bull; Updated {doc.updatedAt}</p>
                  <p className="text-[11px] text-neutral-400 line-clamp-2 leading-relaxed">
                    {doc.aiSummary}
                  </p>
                </div>
                <div className="shrink-0 flex items-center justify-center p-2 rounded-lg bg-neutral-900 border border-white/5">
                  <FileText className="h-6 w-6 text-accent" />
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
