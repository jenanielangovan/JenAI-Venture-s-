"use client";

import React, { useState, useEffect } from "react";
import { useStore } from "@/store/useStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Modal } from "@/components/ui/modal";
import { Folder, Search, Grid, List, Plus, Sparkles, AlertCircle, Clock, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function Projects() {
  const { projects, createProject, setActiveProjectId } = useStore();
  const searchParams = useSearchParams();

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  
  // Create Project Modal States
  const [modalOpen, setModalOpen] = useState(false);
  const [newProjName, setNewProjName] = useState("");
  const [newProjOverview, setNewProjOverview] = useState("");
  const [newProjStrategy, setNewProjStrategy] = useState("");
  const [newProjTags, setNewProjTags] = useState("");

  // Trigger modal open via query params (e.g. keyboard shortcuts)
  useEffect(() => {
    if (searchParams.get("create") === "true") {
      setModalOpen(true);
    }
  }, [searchParams]);

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjName.trim()) return;

    createProject({
      id: newProjName.toLowerCase().replace(/\s+/g, "-"),
      name: newProjName,
      status: "Researching",
      assignedAgents: ["Aria-Research"],
      timeline: "Jun 15 - Jul 30",
      riskIndicator: "Low",
      lastActivity: "Project workspace initialized",
      tags: newProjTags.split(",").map((t) => t.trim()).filter(Boolean),
      overview: newProjOverview,
      strategy: newProjStrategy,
    });

    // Reset Form
    setNewProjName("");
    setNewProjOverview("");
    setNewProjStrategy("");
    setNewProjTags("");
    setModalOpen(false);
  };

  const filteredProjects = projects.filter((proj) => {
    const matchesSearch = proj.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesStatus = statusFilter === "all" || proj.status.toLowerCase() === statusFilter.toLowerCase();
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Folder className="h-4 w-4 text-accent" />
            <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
              Venture Directory
            </span>
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">Active Ventures & Sandbox</h1>
          <p className="text-xs text-neutral-400">
            Monitor ARR, timeline milestones, risk assessments, and progress metrics for each project.
          </p>
        </div>

        <Button variant="accent" size="sm" onClick={() => setModalOpen(true)} className="gap-1.5 cursor-pointer">
          <Plus className="h-4 w-4" /> New Project
        </Button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-neutral-950 p-3.5 rounded-xl border border-white/5">
        <div className="flex flex-1 gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-500" />
            <Input
              placeholder="Search projects by name, tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 text-xs bg-neutral-900 border-none h-8"
            />
          </div>
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs w-36 bg-neutral-900 h-8 border-none"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="researching">Researching</option>
            <option value="completed">Completed</option>
            <option value="paused">Paused</option>
          </Select>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-neutral-900 border border-white/5 rounded-lg p-0.5 self-end sm:self-auto">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded-md cursor-pointer transition-colors ${
              viewMode === "grid" ? "bg-white/5 text-accent" : "text-neutral-500 hover:text-white"
            }`}
          >
            <Grid className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-1.5 rounded-md cursor-pointer transition-colors ${
              viewMode === "list" ? "bg-white/5 text-accent" : "text-neutral-500 hover:text-white"
            }`}
          >
            <List className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Grid Layout */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => {
            const isAlert = proj.riskIndicator === "High";
            
            return (
              <Card key={proj.id} className="glass-panel glass-panel-hover flex flex-col justify-between h-full">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <Badge variant={proj.status === "Completed" ? "success" : proj.status === "Researching" ? "secondary" : "accent"}>
                      {proj.status.toUpperCase()}
                    </Badge>
                    <span className="text-xs font-mono font-medium text-white">{proj.revenue}</span>
                  </div>
                  <CardTitle className="text-sm mt-3 tracking-tight">{proj.name}</CardTitle>
                  <CardDescription className="text-[10px] leading-relaxed line-clamp-2 mt-1">
                    {proj.overview}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pb-4">
                  {/* Progress bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-neutral-500 font-mono">
                      <span>Milestone Progress</span>
                      <span>{proj.progress}%</span>
                    </div>
                    <Progress value={proj.progress} />
                  </div>

                  {/* Telemetry info row */}
                  <div className="flex items-center justify-between text-[9px] text-neutral-500 border-t border-b border-white/[0.03] py-2">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{proj.timeline}</span>
                    </div>
                    {isAlert && (
                      <div className="flex items-center gap-1 text-red-400">
                        <AlertCircle className="h-3 w-3" />
                        <span>High Risk</span>
                      </div>
                    )}
                  </div>

                  {/* Tags & Action Button */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {proj.tags.map((tag) => (
                      <span key={tag} className="text-[9px] bg-white/5 border border-white/5 text-neutral-400 px-1.5 py-0.2 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link href={`/projects/${proj.id}`} className="block w-full">
                    <Button
                      variant="secondary"
                      className="w-full text-xs h-8 cursor-pointer"
                      onClick={() => setActiveProjectId(proj.id)}
                    >
                      Enter Workspace
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* List Layout */}
      {viewMode === "list" && (
        <div className="border border-white/5 bg-neutral-950/60 rounded-xl overflow-hidden">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/5 bg-neutral-950 text-neutral-500 font-semibold uppercase tracking-wider text-[9px]">
                <th className="p-4">Project Name</th>
                <th className="p-4">Status</th>
                <th className="p-4">Revenue</th>
                <th className="p-4">Timeline</th>
                <th className="p-4">Risk Rating</th>
                <th className="p-4">Progress</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {filteredProjects.map((proj) => (
                <tr key={proj.id} className="hover:bg-white/[0.01] transition-colors">
                  <td className="p-4">
                    <div className="font-semibold text-white">{proj.name}</div>
                    <div className="text-[10px] text-neutral-500 truncate max-w-[200px] mt-0.5">{proj.overview}</div>
                  </td>
                  <td className="p-4">
                    <Badge variant={proj.status === "Completed" ? "success" : proj.status === "Researching" ? "secondary" : "accent"}>
                      {proj.status}
                    </Badge>
                  </td>
                  <td className="p-4 font-mono font-medium text-white">{proj.revenue}</td>
                  <td className="p-4 text-neutral-400 font-mono text-[10px]">{proj.timeline}</td>
                  <td className="p-4">
                    <span className={proj.riskIndicator === "High" ? "text-red-400 font-medium" : "text-neutral-400"}>
                      {proj.riskIndicator}
                    </span>
                  </td>
                  <td className="p-4 w-40">
                    <div className="flex items-center gap-2">
                      <Progress value={proj.progress} className="h-1.5" />
                      <span className="font-mono text-[10px] text-neutral-400">{proj.progress}%</span>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <Link href={`/projects/${proj.id}`}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs text-accent cursor-pointer"
                        onClick={() => setActiveProjectId(proj.id)}
                      >
                        Enter
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Project Spawning Creation Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Spawn Autonomous Project Instance">
        <form onSubmit={handleCreateProject} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Project Name</label>
            <Input
              required
              placeholder="e.g. AI Content Planner"
              value={newProjName}
              onChange={(e) => setNewProjName(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Short Overview</label>
            <Textarea
              required
              placeholder="What does this product do?"
              value={newProjOverview}
              onChange={(e) => setNewProjOverview(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Execution Strategy</label>
            <Textarea
              placeholder="What is the GTM or automation hook?"
              value={newProjStrategy}
              onChange={(e) => setNewProjStrategy(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Tags (comma separated)</label>
            <Input
              placeholder="SaaS, Automation, B2B"
              value={newProjTags}
              onChange={(e) => setNewProjTags(e.target.value)}
            />
          </div>
          <div className="flex gap-3 justify-end pt-4 border-t border-white/[0.04]">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="accent" className="flex items-center gap-1.5">
              <Sparkles className="h-4 w-4" /> Instantiate Sandbox
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
