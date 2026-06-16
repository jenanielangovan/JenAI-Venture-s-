"use client";

import React from "react";
import { X, CheckSquare, User, FileText, BadgeDollarSign, Sparkles, Folder, Calendar } from "lucide-react";
import { useStore, Task, Lead, DocumentFile } from "@/store/useStore";
import { cn, formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";

export function InspectorPanel() {
  const { inspector, closeInspector, updateTaskStatus, updateLeadStage, projects } = useStore();
  const { isOpen, itemType, itemData } = inspector;

  if (!isOpen || !itemType || !itemData) return null;

  const getProjectName = (projId: string) => {
    return projects.find((p) => p.id === projId)?.name || "General Workspace";
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (itemType === "task" && itemData.id) {
      updateTaskStatus(itemData.id, e.target.value as Task["status"]);
    }
  };

  const handleStageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (itemType === "lead" && itemData.id) {
      updateLeadStage(itemData.id, e.target.value as Lead["stage"]);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeInspector}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Panel container */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          className="relative z-10 w-full max-w-md border-l border-white/10 bg-[#0c0c0f] h-full flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="flex h-14 items-center justify-between border-b border-white/[0.04] px-6">
            <div className="flex items-center gap-2">
              {itemType === "task" && <CheckSquare className="h-4 w-4 text-accent" />}
              {itemType === "lead" && <User className="h-4 w-4 text-accent" />}
              {itemType === "document" && <FileText className="h-4 w-4 text-accent" />}
              {itemType === "invoice" && <BadgeDollarSign className="h-4 w-4 text-accent" />}
              {itemType === "project" && <Folder className="h-4 w-4 text-accent" />}
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-widest">
                Inspect {itemType}
              </span>
            </div>
            <button
              onClick={closeInspector}
              className="rounded-full p-1 text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Panel Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* TASK DETAIL */}
            {itemType === "task" && (() => {
              const task = itemData as Task;
              return (
                <div className="space-y-6">
                  <div>
                    <Badge variant={task.priority === "high" ? "danger" : task.priority === "medium" ? "warning" : "secondary"} className="mb-2">
                      {(task.priority || "medium").toUpperCase()} PRIORITY
                    </Badge>
                    <h3 className="text-lg font-semibold text-white leading-snug">{task.title}</h3>
                    <p className="text-xs text-neutral-500 mt-1">Project: {getProjectName(task.projectId)}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Description</span>
                    <p className="text-xs text-neutral-300 leading-relaxed bg-neutral-950 p-3 rounded-lg border border-white/[0.03]">
                      {task.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Due Date</span>
                      <div className="flex items-center gap-1.5 text-xs text-neutral-300">
                        <Calendar className="h-3.5 w-3.5 text-neutral-500" />
                        <span>{task.dueDate}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Assigned Agent</span>
                      <p className="text-xs text-neutral-300">{task.assignedAgent || "None (Founder)"}</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Execution Status</span>
                    <Select value={task.status} onChange={handleStatusChange} className="mt-1">
                      <option value="todo">To Do</option>
                      <option value="in-progress">In Progress</option>
                      <option value="review">Under Review</option>
                      <option value="done">Completed</option>
                    </Select>
                  </div>

                  {task.aiScored && (
                    <div className="flex gap-2.5 items-start bg-accent/5 border border-accent/10 rounded-lg p-3">
                      <Sparkles className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-semibold text-accent">AI Prioritized Task</h4>
                        <p className="text-[10px] text-neutral-400 mt-0.5 leading-relaxed">
                          This task was auto-injected and ranked higher based on business dependencies.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* LEAD DETAIL */}
            {itemType === "lead" && (() => {
              const lead = itemData as Lead;
              return (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white leading-snug">{lead.name}</h3>
                    <p className="text-xs text-neutral-500 mt-1">{lead.company} &bull; {lead.email}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Deal Value</span>
                      <p className="text-sm font-semibold text-white">{formatCurrency(lead.value || 0)}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Last Contact</span>
                      <p className="text-xs text-neutral-300">{lead.lastContact}</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Pipeline Stage</span>
                    <Select value={lead.stage} onChange={handleStageChange} className="mt-1">
                      <option value="lead">Lead</option>
                      <option value="qualified">Qualified</option>
                      <option value="meeting">Meeting Schedule</option>
                      <option value="proposal">Proposal Sent</option>
                      <option value="won">Closed Won</option>
                      <option value="lost">Closed Lost</option>
                    </Select>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Timeline Notes</span>
                    <p className="text-xs text-neutral-300 leading-relaxed bg-neutral-950 p-3 rounded-lg border border-white/[0.03]">
                      {lead.notes}
                    </p>
                  </div>

                  {lead.aiSuggestion && (
                    <div className="flex gap-2.5 items-start bg-accent/5 border border-accent/10 rounded-lg p-3">
                      <Sparkles className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-semibold text-accent">AI Auto-Recommendation</h4>
                        <p className="text-[10px] text-neutral-400 mt-0.5 leading-relaxed">
                          {lead.aiSuggestion}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* DOCUMENT DETAIL */}
            {itemType === "document" && (() => {
              const doc = itemData as DocumentFile;
              return (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-md font-semibold text-white leading-snug break-all">{doc.name}</h3>
                    <div className="flex gap-2 text-[10px] text-neutral-500 mt-1">
                      <span>{doc.size}</span>
                      <span>&bull;</span>
                      <span>Updated {doc.updatedAt}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-accent" />
                      <span className="text-[10px] font-semibold text-accent uppercase tracking-wider">AI Document Summary</span>
                    </div>
                    <div className="text-xs text-neutral-300 leading-relaxed bg-neutral-950/70 p-4 rounded-lg border border-white/[0.03]">
                      {doc.aiSummary}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Project Context</span>
                    <p className="text-xs text-white">{getProjectName(doc.projectId)}</p>
                  </div>

                  <Button variant="secondary" className="w-full text-xs">
                    Download File
                  </Button>
                </div>
              );
            })()}

            {/* INVOICE DETAIL */}
            {itemType === "invoice" && (() => {
              const invoice = itemData as { id: string; client: string; amount: number; status: "paid" | "pending" | "overdue"; date: string };
              return (
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-white leading-snug">{invoice.id}</h3>
                      <p className="text-xs text-neutral-500 mt-1">Issued {invoice.date}</p>
                    </div>
                    <Badge variant={invoice.status === "paid" ? "success" : invoice.status === "pending" ? "warning" : "danger"}>
                      {(invoice.status || "pending").toUpperCase()}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Client</span>
                      <p className="text-xs text-white">{invoice.client}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Amount Due</span>
                      <p className="text-sm font-semibold text-white">{formatCurrency(invoice.amount || 0)}</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Action Items</span>
                    <div className="flex gap-2">
                      <Button variant="primary" size="sm" className="flex-1 text-xs">
                        Resend Invoice
                      </Button>
                      <Button variant="secondary" size="sm" className="flex-1 text-xs">
                        Record Payment
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Footer controls */}
          <div className="border-t border-white/[0.04] p-4 bg-neutral-950/40 flex justify-end">
            <Button variant="ghost" size="sm" onClick={closeInspector}>
              Close Inspector
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
