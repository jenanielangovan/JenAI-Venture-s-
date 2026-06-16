"use client";

import React, { useState } from "react";
import { useStore } from "@/store/useStore";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FileText, Search, Plus, UploadCloud, FolderOpen, AlertCircle, Sparkles } from "lucide-react";

export default function Documents() {
  const { documents, openInspector, projects } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.aiSummary.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = selectedType === "all" || doc.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getProjectName = (projId: string) => {
    return projects.find((p) => p.id === projId)?.name || "General Workspace";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <FolderOpen className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Venture Files
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Venture Document Manager</h1>
        <p className="text-xs text-neutral-400">
          Upload strategic files, review AI auto-summaries, and inspect project document folders.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload zone & File list */}
        <div className="lg:col-span-2 space-y-6">
          {/* Drag upload zone */}
          <div className="border border-dashed border-white/10 hover:border-white/20 bg-neutral-950/60 p-8 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer transition-all">
            <UploadCloud className="h-8 w-8 text-neutral-500 mb-3" />
            <p className="text-xs font-semibold text-white">Drag and drop file here</p>
            <p className="text-[10px] text-neutral-500 mt-1 leading-normal">
              Support PDF, CSV, DOCX formats. Files are auto-scanned by JenAI.
            </p>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-neutral-950 p-3 rounded-xl border border-white/5">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-500" />
              <Input
                placeholder="Search file database..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 text-xs bg-neutral-900 border-none h-8"
              />
            </div>
            <div className="flex gap-1">
              {["all", "pdf", "json", "doc"].map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedType(t)}
                  className={`text-[10px] px-2.5 py-1 rounded-md border transition-all cursor-pointer ${
                    selectedType === t
                      ? "border-accent bg-accent/10 text-white"
                      : "border-white/5 bg-neutral-900 text-neutral-400 hover:text-white"
                  }`}
                >
                  {t.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Files List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredDocs.map((doc) => (
              <Card
                key={doc.id}
                onClick={() => openInspector("document", doc)}
                className="glass-panel glass-panel-hover cursor-pointer p-4 flex gap-3.5 justify-between text-xs"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 justify-between">
                    <h4 className="font-semibold text-white truncate">{doc.name}</h4>
                    <span className="text-[9px] bg-accent/20 border border-accent/25 text-accent px-1.5 rounded-md font-bold tracking-wider shrink-0 flex items-center gap-0.5">
                      <Sparkles className="h-2.5 w-2.5 animate-pulse" /> Summarized
                    </span>
                  </div>
                  <p className="text-[10px] text-neutral-500">
                    Scope: {getProjectName(doc.projectId)} &bull; {doc.size}
                  </p>
                  <p className="text-[10px] text-neutral-400 line-clamp-2 leading-relaxed">
                    {doc.aiSummary}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-6">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm">Storage Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                <span className="text-neutral-500">Allowance Credits</span>
                <span className="font-semibold text-white">4.2 MB / 100 MB</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/[0.03]">
                <span className="text-neutral-500">Indexed Files</span>
                <span className="font-semibold text-white">{documents.length} files</span>
              </div>
              <div className="bg-neutral-950 p-3 rounded-lg border border-white/[0.03] space-y-1">
                <h4 className="font-semibold text-white text-[11px] flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-accent animate-pulse" /> Vectorized Indexes
                </h4>
                <p className="text-[10px] text-neutral-500 leading-normal">
                  All documents uploaded are vectorized and linked directly to the Memory Knowledge Graph for conversational prompts.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
