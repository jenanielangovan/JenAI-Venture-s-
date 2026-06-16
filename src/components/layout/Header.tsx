"use client";

import React, { useState, useRef, useEffect } from "react";
import { useStore } from "@/store/useStore";
import { Search, Bell, Sparkles, Cpu, Layers, Check, ChevronDown, User, CheckSquare } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function Header() {
  const {
    activeProjectId,
    setActiveProjectId,
    projects,
    setCommandPaletteOpen,
    notifications,
    markNotificationsAsRead,
    executiveAIState,
    agentMonitor
  } = useStore();

  const [projDropdownOpen, setProjDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const projRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];
  const unreadNotifs = notifications.filter((n) => !n.read);
  const isAISpinning = executiveAIState.isExecuting;

  // Handle closing dropdowns on click outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (projRef.current && !projRef.current.contains(e.target as Node)) {
        setProjDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifDropdownOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutsideClick);
    return () => window.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <header className="flex h-14 w-full items-center justify-between border-b border-white/5 bg-[#09090b]/80 backdrop-blur-md px-6 z-20 sticky top-0">
      {/* Scope Selector */}
      <div className="flex items-center gap-4">
        {/* Project Switcher */}
        <div className="relative" ref={projRef}>
          <button
            onClick={() => setProjDropdownOpen(!projDropdownOpen)}
            className="flex items-center gap-2 rounded-lg bg-neutral-900 border border-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:border-white/10 transition-colors cursor-pointer"
          >
            <Layers className="h-3.5 w-3.5 text-accent" />
            <span className="truncate max-w-[150px]">{activeProject.name}</span>
            <ChevronDown className="h-3 w-3 text-neutral-500" />
          </button>

          {projDropdownOpen && (
            <div className="absolute left-0 mt-1.5 w-56 rounded-lg border border-white/10 bg-[#0c0c0f] p-1 shadow-2xl z-50">
              <div className="px-2.5 py-1 text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
                Select Active Project
              </div>
              <div className="flex flex-col gap-0.5 mt-1">
                {projects.map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => {
                      setActiveProjectId(proj.id);
                      setProjDropdownOpen(false);
                    }}
                    className={`flex items-center justify-between w-full rounded-md px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                      proj.id === activeProjectId
                        ? "bg-white/5 text-white font-medium"
                        : "text-neutral-400 hover:bg-white/[0.02] hover:text-white"
                    }`}
                  >
                    <span>{proj.name}</span>
                    {proj.id === activeProjectId && <Check className="h-3.5 w-3.5 text-accent" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Demo Indicator */}
        <Badge variant="accent" className="text-[10px] tracking-wider py-0.5">
          DEMO DATA
        </Badge>
      </div>

      {/* Global Center / Right Side controls */}
      <div className="flex items-center gap-4">
        {/* Cmd+K trigger search */}
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="flex h-9 items-center gap-2 rounded-lg bg-white/[0.02] border border-white/5 px-3 text-left text-neutral-500 hover:text-neutral-400 hover:bg-white/[0.04] transition-all cursor-pointer w-48 md:w-60"
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="text-xs flex-1">Search...</span>
          <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-0.5 rounded border border-white/10 bg-neutral-900 px-1.5 text-[9px] font-medium font-mono text-neutral-500">
            Ctrl K
          </kbd>
        </button>

        {/* Agent Monitor Active Pulse */}
        <div className="hidden lg:flex items-center gap-2 bg-neutral-900 border border-white/5 rounded-lg px-2.5 py-1.5 text-xs text-neutral-400">
          <span className="relative flex h-2 w-2">
            <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${isAISpinning ? "animate-ping bg-amber-400" : "animate-pulse bg-green-500"}`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${isAISpinning ? "bg-amber-400" : "bg-green-500"}`}></span>
          </span>
          <span className="font-mono text-[10px] truncate max-w-[160px]">
            {isAISpinning ? `JenAI: Running (${agentMonitor.activeAgent})` : "JenAI: Idle"}
          </span>
        </div>

        {/* Notifications Icon & Panel */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => {
              setNotifDropdownOpen(!notifDropdownOpen);
              if (!notifDropdownOpen) markNotificationsAsRead();
            }}
            className="relative p-2 rounded-lg hover:bg-white/5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            {unreadNotifs.length > 0 && (
              <span className="absolute top-1 right-1 flex h-2 w-2 rounded-full bg-amber-500 pulse-glow-amber"></span>
            )}
          </button>

          {notifDropdownOpen && (
            <div className="absolute right-0 mt-1.5 w-80 rounded-lg border border-white/10 bg-[#0c0c0f] p-1 shadow-2xl z-50">
              <div className="flex items-center justify-between border-b border-white/[0.04] px-3 py-2 text-xs font-semibold text-white">
                <span>Recent Updates</span>
                <span className="text-[10px] text-neutral-500 font-normal">
                  {unreadNotifs.length} new notifications
                </span>
              </div>
              <div className="flex flex-col gap-0.5 max-h-[300px] overflow-y-auto mt-1 p-1">
                {notifications.length > 0 ? (
                  notifications.map((notif) => {
                    const isUnread = !notif.read;
                    return (
                      <Link
                        key={notif.id}
                        href={notif.link || "#"}
                        onClick={() => setNotifDropdownOpen(false)}
                        className={`flex flex-col gap-1 rounded-md p-2.5 transition-colors text-left ${
                          isUnread ? "bg-white/[0.03] hover:bg-white/[0.05]" : "hover:bg-white/[0.01]"
                        }`}
                      >
                        <div className="flex items-center gap-2 justify-between">
                          <span className={`text-xs font-medium ${isUnread ? "text-white" : "text-neutral-300"}`}>
                            {notif.title}
                          </span>
                          <span className="text-[9px] text-neutral-600">{notif.time}</span>
                        </div>
                        <p className="text-[10px] text-neutral-500 leading-normal">{notif.description}</p>
                      </Link>
                    );
                  })
                ) : (
                  <div className="py-6 text-center text-xs text-neutral-600">No notifications</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar */}
        <div className="h-7 w-7 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center text-xs font-semibold text-neutral-300 cursor-pointer hover:border-white/20 transition-all">
          FA
        </div>
      </div>
    </header>
  );
}
