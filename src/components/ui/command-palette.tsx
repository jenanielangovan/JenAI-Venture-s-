"use client";

import React, { useEffect, useState, useRef } from "react";
import { Search, Folder, FileText, User, Terminal, ArrowRight, CornerDownLeft, Sparkles, HelpCircle } from "lucide-react";
import { useStore } from "@/store/useStore";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

export function CommandPalette() {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    projects,
    leads,
    documents,
    setActiveProjectId,
    openInspector,
  } = useStore();

  const [query, setQuery] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Keyboard shortcut listener for opening
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  // Focus input when opened
  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [commandPaletteOpen]);

  // Command palette results list
  const getFilteredResults = () => {
    const searchVal = query.toLowerCase().trim();
    const results: SearchResult[] = [];

    // Static Navigation Commands
    const navs = [
      { id: "nav-dash", title: "Go to Dashboard", subtitle: "Navigation", type: "command", icon: ArrowRight, action: () => router.push("/") },
      { id: "nav-exec", title: "Go to Executive AI", subtitle: "Navigation", type: "command", icon: Sparkles, action: () => router.push("/executive-ai") },
      { id: "nav-proj", title: "Go to Projects List", subtitle: "Navigation", type: "command", icon: Folder, action: () => router.push("/projects") },
      { id: "nav-res", title: "Go to Market Research", subtitle: "Navigation", type: "command", icon: FileText, action: () => router.push("/research") },
      { id: "nav-crm", title: "Go to CRM Pipeline", subtitle: "Navigation", type: "command", icon: User, action: () => router.push("/crm") },
    ];

    if (!searchVal) {
      // Return basic actions if search is empty
      return navs.slice(0, 4);
    }

    // Filter Navigation Commands
    navs.forEach((n) => {
      if (n.title.toLowerCase().includes(searchVal) || n.subtitle.toLowerCase().includes(searchVal)) {
        results.push(n);
      }
    });

    // Filter Projects
    projects.forEach((p) => {
      if (p.name.toLowerCase().includes(searchVal) || p.tags.some((t) => t.toLowerCase().includes(searchVal))) {
        results.push({
          id: `p-${p.id}`,
          title: `Project: ${p.name}`,
          subtitle: `Active tags: ${p.tags.join(", ")}`,
          type: "project",
          icon: Folder,
          action: () => {
            setActiveProjectId(p.id);
            router.push(`/projects/${p.id}`);
          },
        });
      }
    });

    // Filter Leads
    leads.forEach((l) => {
      if (l.name.toLowerCase().includes(searchVal) || l.company.toLowerCase().includes(searchVal)) {
        results.push({
          id: `l-${l.id}`,
          title: `Lead: ${l.name}`,
          subtitle: `Company: ${l.company} | Stage: ${l.stage}`,
          type: "lead",
          icon: User,
          action: () => {
            openInspector("lead", l);
          },
        });
      }
    });

    // Filter Documents
    documents.forEach((d) => {
      if (d.name.toLowerCase().includes(searchVal) || d.aiSummary.toLowerCase().includes(searchVal)) {
        results.push({
          id: `d-${d.id}`,
          title: `Doc: ${d.name}`,
          subtitle: `Type: ${d.type.toUpperCase()} | AI parsed`,
          type: "document",
          icon: FileText,
          action: () => {
            openInspector("document", d);
          },
        });
      }
    });

    return results;
  };

  const results = getFilteredResults();

  // Keyboard navigation inside list
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setCommandPaletteOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[selectedIndex]) {
        executeResult(results[selectedIndex]);
      }
    }
  };

  const executeResult = (item: SearchResult) => {
    item.action();
    setCommandPaletteOpen(false);
    setQuery("");
  };

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCommandPaletteOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="relative z-10 w-full max-w-2xl rounded-xl border border-white/10 bg-[#0b0b0e] shadow-2xl text-foreground flex flex-col overflow-hidden"
            onKeyDown={handleKeyDown}
          >
            {/* Input Wrapper */}
            <div className="flex items-center gap-3 border-b border-white/[0.04] px-4 py-3.5">
              <Search className="h-5 w-5 text-neutral-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search projects, documents, leads, commands... (Esc to close)"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                className="w-full bg-transparent text-sm text-white placeholder-neutral-500 outline-none border-none focus:ring-0 focus:outline-none"
              />
              <span className="text-[10px] bg-neutral-900 border border-white/10 text-neutral-400 px-1.5 py-0.5 rounded">
                ESC
              </span>
            </div>

            {/* Results list */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {results.length > 0 ? (
                <div className="flex flex-col gap-0.5">
                  {results.map((item, index) => {
                    const Icon = item.icon;
                    const isSelected = index === selectedIndex;

                    return (
                      <button
                        key={item.id}
                        onClick={() => executeResult(item)}
                        onMouseEnter={() => setSelectedIndex(index)}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                          isSelected ? "bg-white/5 text-white" : "text-neutral-400 hover:text-neutral-200"
                        }`}
                      >
                        <div className={`p-1.5 rounded-md ${isSelected ? "bg-white/10 text-accent" : "bg-neutral-950 border border-white/5 text-neutral-500"}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium leading-none truncate">{item.title}</p>
                          <p className="text-xs text-neutral-500 mt-1 truncate">{item.subtitle}</p>
                        </div>
                        {isSelected && (
                          <div className="flex items-center gap-1 text-[10px] text-neutral-500 bg-neutral-900 border border-white/10 px-1.5 py-0.5 rounded">
                            <CornerDownLeft className="h-3 w-3" />
                            Enter
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <HelpCircle className="h-8 w-8 text-neutral-600 mb-2" />
                  <p className="text-sm font-medium text-neutral-400">No results found for &ldquo;{query}&rdquo;</p>
                  <p className="text-xs text-neutral-600 mt-1">Try searching projects, leads, or documents</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/[0.04] bg-neutral-950 px-4 py-2.5 text-[10px] text-neutral-500">
              <div className="flex gap-4">
                <span>↑↓ Navigation</span>
                <span>⏎ Select</span>
              </div>
              <div>
                <span>Press <span className="text-neutral-400 font-medium font-mono">/</span> anywhere to search</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
