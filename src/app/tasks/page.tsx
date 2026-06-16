"use client";

import React, { useState } from "react";
import { useStore } from "@/store/useStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CheckSquare, Plus, Search, Grid, List, Sparkles, Calendar, ChevronRight, User } from "lucide-react";

export default function Tasks() {
  const { tasks, addTask, openInspector, projects } = useStore();
  
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [searchQuery, setSearchQuery] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskProj, setNewTaskProj] = useState("ai-website-audit");

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    addTask({
      projectId: newTaskProj,
      title: newTaskTitle,
      description: "Custom task added from master checklist.",
      status: "todo",
      priority: "medium",
      dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    });
    setNewTaskTitle("");
  };

  const getProjectName = (projId: string) => {
    return projects.find((p) => p.id === projId)?.name || "General";
  };

  const filteredTasks = tasks.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      t.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProj = projectFilter === "all" || t.projectId === projectFilter;
    return matchesSearch && matchesProj;
  });

  const todoTasks = filteredTasks.filter((t) => t.status === "todo");
  const inProgressTasks = filteredTasks.filter((t) => t.status === "in-progress");
  const doneTasks = filteredTasks.filter((t) => t.status === "done" || t.status === "review");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CheckSquare className="h-4 w-4 text-accent" />
            <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
              Action Plan Matrix
            </span>
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">Milestone Task Coordinator</h1>
          <p className="text-xs text-neutral-400">
            Organize startup checklists, audit priority rankings, and view autonomous task statuses.
          </p>
        </div>
      </div>

      {/* Task Creation Form */}
      <form onSubmit={handleAddTask} className="flex flex-wrap gap-2.5 bg-neutral-950 p-3.5 border border-white/5 rounded-xl max-w-2xl text-xs">
        <input
          required
          type="text"
          placeholder="I want to..."
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          className="flex-1 min-w-[200px] bg-transparent text-white px-3 border-none outline-none focus:ring-0 focus:outline-none"
        />
        <Select
          value={newTaskProj}
          onChange={(e) => setNewTaskProj(e.target.value)}
          className="bg-neutral-900 border-none h-8 w-44 text-xs"
        >
          {projects.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </Select>
        <Button type="submit" variant="accent" className="h-8 text-xs cursor-pointer">
          Add Task
        </Button>
      </form>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-neutral-950 p-3.5 rounded-xl border border-white/5">
        <div className="flex flex-1 gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-500" />
            <Input
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 text-xs bg-neutral-900 border-none h-8"
            />
          </div>
          <Select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="text-xs w-44 bg-neutral-900 h-8 border-none"
          >
            <option value="all">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </Select>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-neutral-900 border border-white/5 rounded-lg p-0.5 self-end sm:self-auto">
          <button
            onClick={() => setViewMode("kanban")}
            className={`p-1.5 rounded-md cursor-pointer transition-colors ${
              viewMode === "kanban" ? "bg-white/5 text-accent" : "text-neutral-500 hover:text-white"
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

      {/* Kanban Layout */}
      {viewMode === "kanban" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1: TODO */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-white/[0.04] pb-2 text-xs">
              <span className="font-semibold text-white">To Do ({todoTasks.length})</span>
            </div>
            <div className="space-y-3">
              {todoTasks.map((t) => (
                <Card
                  key={t.id}
                  onClick={() => openInspector("task", t)}
                  className="border border-white/5 bg-neutral-900/60 p-3.5 hover:border-white/10 transition-all cursor-pointer text-xs space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono text-neutral-500">{getProjectName(t.projectId)}</span>
                    {t.aiScored && (
                      <span title="AI Prioritized" className="shrink-0">
                        <Sparkles className="h-3.5 w-3.5 text-accent animate-pulse" />
                      </span>
                    )}
                  </div>
                  <h4 className="font-medium text-white leading-normal">{t.title}</h4>
                  <div className="flex justify-between items-center text-[9px] text-neutral-500 pt-2 border-t border-white/[0.02]">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> Due {t.dueDate}
                    </span>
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
              <span className="font-semibold text-white">In Progress ({inProgressTasks.length})</span>
            </div>
            <div className="space-y-3">
              {inProgressTasks.map((t) => (
                <Card
                  key={t.id}
                  onClick={() => openInspector("task", t)}
                  className="border border-white/5 bg-neutral-900/60 p-3.5 hover:border-white/10 transition-all cursor-pointer text-xs space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono text-neutral-500">{getProjectName(t.projectId)}</span>
                    {t.aiScored && (
                      <span title="AI Prioritized" className="shrink-0">
                        <Sparkles className="h-3.5 w-3.5 text-accent animate-pulse" />
                      </span>
                    )}
                  </div>
                  <h4 className="font-medium text-white leading-normal">{t.title}</h4>
                  <div className="flex justify-between items-center text-[9px] text-neutral-500 pt-2 border-t border-white/[0.02]">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> Due {t.dueDate}
                    </span>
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
              <span className="font-semibold text-white">Completed ({doneTasks.length})</span>
            </div>
            <div className="space-y-3">
              {doneTasks.map((t) => (
                <Card
                  key={t.id}
                  onClick={() => openInspector("task", t)}
                  className="border border-white/5 bg-neutral-900/60 p-3.5 opacity-60 hover:opacity-85 transition-opacity cursor-pointer text-xs space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-mono text-neutral-500">{getProjectName(t.projectId)}</span>
                  </div>
                  <h4 className="font-medium text-white line-through leading-normal">{t.title}</h4>
                  <div className="flex justify-between items-center text-[9px] text-neutral-500 pt-2 border-t border-white/[0.02]">
                    <span>Done</span>
                    <span className="bg-green-950 text-green-400 px-1.5 py-0.2 rounded font-semibold text-[9px]">Complete</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* List Layout */}
      {viewMode === "list" && (
        <div className="border border-white/5 bg-neutral-950/60 rounded-xl overflow-hidden text-xs">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/5 bg-neutral-950 text-neutral-500 font-semibold uppercase tracking-wider text-[9px]">
                <th className="p-4">Task Milestone</th>
                <th className="p-4">Venture</th>
                <th className="p-4">Status</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Due Date</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {filteredTasks.map((t) => (
                <tr key={t.id} className="hover:bg-white/[0.01] transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {t.aiScored && <Sparkles className="h-3.5 w-3.5 text-accent shrink-0 animate-pulse" />}
                      <span className={t.status === "done" ? "line-through text-neutral-500" : "font-medium text-white"}>
                        {t.title}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-neutral-400">{getProjectName(t.projectId)}</td>
                  <td className="p-4">
                    <Badge variant={t.status === "done" ? "success" : t.status === "in-progress" ? "accent" : "secondary"}>
                      {t.status.toUpperCase()}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <Badge variant={t.priority === "high" ? "danger" : t.priority === "medium" ? "warning" : "secondary"}>
                      {t.priority}
                    </Badge>
                  </td>
                  <td className="p-4 font-mono text-[10px] text-neutral-400">{t.dueDate}</td>
                  <td className="p-4 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs text-accent cursor-pointer"
                      onClick={() => openInspector("task", t)}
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
    </div>
  );
}
