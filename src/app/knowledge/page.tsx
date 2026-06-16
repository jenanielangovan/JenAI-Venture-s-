"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Brain, Search, Sparkles, BookOpen, Terminal, Shield, FileText, Lightbulb } from "lucide-react";

export default function Knowledge() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | "ideas" | "sops" | "prompts">("all");

  const wikiEntries = [
    {
      id: "w1",
      title: "Google PageSpeed Audit SOP",
      category: "sops",
      summary: "Standard procedure to parse Lighthouse scorecards, generate business audits, and map out visual metrics in PDF files.",
      tags: ["Scraper", "Audit", "SEO"]
    },
    {
      id: "w2",
      title: "Delaware LLC Incorporation Playbook",
      category: "sops",
      summary: "Detailed steps for setting up Delaware entities, connecting Mercury accounts, and integrating Stripe credit processors.",
      tags: ["Legal", "Finances"]
    },
    {
      id: "w3",
      title: "Cold Email Prompt Bundle v2",
      category: "prompts",
      summary: "Validated prompt scripts for Claude 3.5 Sonnet to draft highly personalized sales outreach copy targeting startup SaaS.",
      tags: ["Claude", "Outreach"]
    },
    {
      id: "w4",
      title: "Micro-SaaS Niche Exploration Framework",
      category: "ideas",
      summary: "Structured parameters for analyzing YC, ProductHunt, and keyword databases to index micro-niche SaaS potentials.",
      tags: ["Growth", "Research"]
    }
  ];

  const filteredEntries = wikiEntries.filter((e) => {
    const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === "all" || e.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            Internal Memory Vault
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">AI Knowledge Base & Wiki</h1>
        <p className="text-xs text-neutral-400">
          Store startup playbooks, configure prompt templates, and view lessons learned database.
        </p>
      </div>

      {/* Categories Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-neutral-950 p-3.5 rounded-xl border border-white/5">
        <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto">
          {(
            [
              { id: "all", label: "All Repository" },
              { id: "ideas", label: "Ideas Sandbox" },
              { id: "sops", label: "SOP Manuals" },
              { id: "prompts", label: "Prompt Library" }
            ] as const
          ).map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                activeCategory === c.id
                  ? "border-accent bg-accent/10 text-white"
                  : "border-white/5 bg-neutral-900 text-neutral-400 hover:text-white"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-60">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-500" />
          <Input
            placeholder="Search wiki sheets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 text-xs bg-neutral-900 border-none h-8"
          />
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEntries.map((entry) => (
          <Card key={entry.id} className="glass-panel glass-panel-hover flex flex-col justify-between">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <Badge variant={entry.category === "sops" ? "accent" : entry.category === "prompts" ? "secondary" : "default"}>
                  {entry.category.toUpperCase()}
                </Badge>
              </div>
              <CardTitle className="text-sm mt-3 flex items-center gap-1.5 text-white">
                {entry.category === "sops" ? (
                  <Shield className="h-4 w-4 text-accent" />
                ) : entry.category === "prompts" ? (
                  <Terminal className="h-4 w-4 text-accent" />
                ) : (
                  <Lightbulb className="h-4 w-4 text-accent" />
                )}
                {entry.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pb-4">
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                {entry.summary}
              </p>
              
              <div className="flex justify-between items-center border-t border-white/[0.03] pt-3 mt-2">
                <div className="flex gap-1">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="text-[9px] bg-white/5 text-neutral-500 border border-white/5 px-1.5 py-0.2 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <Button variant="ghost" size="sm" className="h-7 text-[10px] text-accent">
                  Read Playbook &gt;
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
