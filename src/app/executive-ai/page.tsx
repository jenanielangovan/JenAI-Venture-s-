"use client";

import React, { useState } from "react";
import { useStore } from "@/store/useStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Sparkles,
  Paperclip,
  Mic,
  Send,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Play,
  Check,
  FileText,
  Users,
  Activity,
  Terminal,
  Clock
} from "lucide-react";

export default function ExecutiveAI() {
  const {
    executiveAIState,
    sendPromptToExecutive,
    runNextAIStep,
    approvals,
    approveRequest,
    rejectRequest,
    tasks
  } = useStore();

  const [inputVal, setInputVal] = useState("");
  const { currentPrompt, isExecuting, activeStepIndex, pipeline, logs, chatHistory, suggestedPrompts } = executiveAIState;

  const pendingApprovals = approvals.filter((a) => a.projectId === "ai-website-audit" && a.status === "pending");
  const extractedTasks = tasks.filter((t) => t.projectId === "ai-website-audit");

  const handleSend = () => {
    if (!inputVal.trim()) return;
    sendPromptToExecutive(inputVal);
    setInputVal("");
  };

  const handlePromptClick = (p: string) => {
    sendPromptToExecutive(p);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Executive AI Operator
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Strategy Execution Workspace</h1>
        <p className="text-xs text-neutral-400">
          Define your venture goal, audit agent pipelines, and approve generated deliverables.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat / Conversation Workspace */}
        <div className="lg:col-span-2 flex flex-col h-[650px] border border-white/5 bg-neutral-950/60 rounded-xl relative overflow-hidden">
          {/* Active Goal Scope */}
          <div className="flex h-12 items-center justify-between border-b border-white/[0.04] bg-neutral-950 px-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span>
              <span className="text-[11px] font-semibold text-neutral-300 truncate">
                Goal: {currentPrompt}
              </span>
            </div>
            <Badge variant="accent" className="text-[9px]">Scope Active</Badge>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatHistory.map((chat, idx) => {
              const isUser = chat.sender === "user";
              return (
                <div
                  key={idx}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-xl p-3.5 text-xs leading-relaxed ${
                      isUser
                        ? "bg-accent/10 border border-accent/25 text-white"
                        : "bg-neutral-900 border border-white/5 text-neutral-300"
                    }`}
                  >
                    <div className="flex items-center gap-2 justify-between mb-1.5 text-[9px] text-neutral-500 font-mono">
                      <span>{isUser ? "Founder (You)" : "JenAI Core"}</span>
                      <span>{chat.time}</span>
                    </div>
                    <p className="whitespace-pre-wrap">{chat.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Suggested Prompts */}
          <div className="p-3 bg-neutral-950/40 border-t border-white/[0.04] flex gap-2 overflow-x-auto whitespace-nowrap">
            {suggestedPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handlePromptClick(p)}
                className="text-[10px] bg-neutral-900 hover:bg-neutral-800 border border-white/5 hover:border-white/10 text-neutral-300 px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Prompt Input Form */}
          <div className="p-4 bg-neutral-950 border-t border-white/[0.04] flex items-center gap-2">
            <button className="p-2 text-neutral-500 hover:text-white transition-colors cursor-pointer" title="Attach file">
              <Paperclip className="h-4 w-4" />
            </button>
            <button className="p-2 text-neutral-500 hover:text-white transition-colors cursor-pointer" title="Voice Input">
              <Mic className="h-4 w-4" />
            </button>
            <Input
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask JenAI to revise plans, generate assets, or scale outreach..."
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 bg-neutral-900/60"
            />
            <Button variant="primary" size="icon" onClick={handleSend} className="h-9 w-9">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Timeline & Operations Status Column */}
        <div className="space-y-6">
          {/* Executive Timeline Pipeline */}
          <Card className="glass-panel">
            <CardHeader className="pb-3 border-b border-white/[0.04]">
              <div className="flex justify-between items-center">
                <CardTitle className="text-xs">Execution Pipeline</CardTitle>
                {activeStepIndex < pipeline.length && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 text-[9px] gap-1 px-1.5 hover:bg-white/5 text-accent"
                    onClick={runNextAIStep}
                  >
                    <Play className="h-2.5 w-2.5" /> Next Step
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-4 p-4">
              <div className="relative border-l border-white/10 ml-2.5 pl-4 space-y-4.5">
                {pipeline.map((step, idx) => {
                  const isCompleted = step.status === "completed";
                  const isRunning = step.status === "running";
                  const isIdle = step.status === "idle";

                  return (
                    <div key={idx} className="relative flex flex-col gap-0.5">
                      {/* Node Indicator circle */}
                      <span
                        className={`absolute -left-[23.5px] top-1 flex h-4 w-4 items-center justify-center rounded-full border text-[9px] ${
                          isCompleted
                            ? "bg-accent border-accent text-black"
                            : isRunning
                            ? "bg-amber-950 border-amber-500 text-amber-400 animate-pulse pulse-glow-amber"
                            : "bg-neutral-950 border-neutral-800 text-neutral-600"
                        }`}
                      >
                        {isCompleted ? <Check className="h-2.5 w-2.5" /> : idx + 1}
                      </span>
                      <span className={`text-[11px] font-semibold ${isCompleted ? "text-white" : isRunning ? "text-amber-400" : "text-neutral-500"}`}>
                        {step.name}
                      </span>
                      <span className="text-[10px] text-neutral-500 leading-normal">
                        {step.description}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Pending Approvals */}
          <Card className="glass-panel">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs">Required Clearances</CardTitle>
              <CardDescription className="text-[10px]">Approve code deploy and outreach outbound actions.</CardDescription>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
              {pendingApprovals.length > 0 ? (
                pendingApprovals.map((req) => (
                  <div key={req.id} className="bg-neutral-950 border border-white/5 rounded-lg p-3 space-y-2">
                    <div className="flex justify-between items-center text-[9px] text-neutral-500 font-mono">
                      <span>CLEARANCE NEEDED</span>
                      <span>{req.type.toUpperCase()}</span>
                    </div>
                    <h4 className="text-xs font-semibold text-white leading-snug">{req.title}</h4>
                    <pre className="text-[9px] bg-neutral-900/40 p-2 border border-white/[0.02] rounded text-neutral-400 font-mono whitespace-pre-wrap max-h-20 overflow-y-auto">
                      {req.content}
                    </pre>
                    <div className="flex gap-2 justify-end pt-1">
                      <Button variant="ghost" size="sm" className="text-[9px] h-6.5 px-2" onClick={() => rejectRequest(req.id)}>
                        Reject
                      </Button>
                      <Button variant="accent" size="sm" className="text-[9px] h-6.5 px-2" onClick={() => approveRequest(req.id)}>
                        Approve Run
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-6 text-center text-xs text-neutral-500">
                  No approvals pending in this project context
                </div>
              )}
            </CardContent>
          </Card>

          {/* Task Extraction Checklists */}
          <Card className="glass-panel">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs">Extracted Milestones</CardTitle>
              <CardDescription className="text-[10px]">Autoscheduled task deliverables for active team.</CardDescription>
            </CardHeader>
            <CardContent className="p-3 space-y-2 max-h-48 overflow-y-auto">
              {extractedTasks.map((t) => (
                <div key={t.id} className="flex gap-2.5 items-start text-xs bg-neutral-950 p-2 rounded-lg border border-white/[0.03]">
                  <span className={`mt-0.5 rounded px-1 text-[9px] font-bold ${
                    t.status === "done" ? "bg-green-950 text-green-400" : "bg-neutral-900 text-neutral-500"
                  }`}>
                    {t.status.toUpperCase()}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium truncate ${t.status === "done" ? "line-through text-neutral-500" : "text-white"}`}>{t.title}</p>
                    <p className="text-[9px] text-neutral-500">Due {t.dueDate} &bull; Agent: {t.assignedAgent || "Founder"}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Log Feed Console output */}
      <Card className="glass-panel">
        <CardHeader className="pb-2 border-b border-white/[0.04]">
          <CardTitle className="text-xs flex items-center gap-1.5">
            <Terminal className="h-4 w-4 text-accent" />
            Agent Run Execution Console
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 bg-neutral-950 font-mono text-[10px] text-neutral-400 space-y-1.5 max-h-48 overflow-y-auto">
          {logs.map((log, index) => (
            <div key={index} className="flex gap-2">
              <span className="text-neutral-600">[{index + 1}]</span>
              <span>{log}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
