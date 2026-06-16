"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/store/useStore";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FolderKanban,
  Sparkles,
  SearchCode,
  Hammer,
  Megaphone,
  TrendingUp,
  Users,
  BadgeDollarSign,
  FileBarChart,
  Brain,
  CheckSquare,
  Network,
  Cpu,
  FileCode,
  Settings,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Unplug
} from "lucide-react";

const navigationItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Executive AI", href: "/executive-ai", icon: Sparkles, badge: "AI" },
  { name: "Projects", href: "/projects", icon: FolderKanban },
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "divider1", href: "", isDivider: true, label: "Founder Tools" },
  { name: "Research", href: "/research", icon: SearchCode },
  { name: "Builder", href: "/builder", icon: Hammer },
  { name: "Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Knowledge", href: "/knowledge", icon: Brain },
  { name: "divider2", href: "", isDivider: true, label: "Business Operations" },
  { name: "Sales", href: "/sales", icon: TrendingUp },
  { name: "CRM", href: "/crm", icon: Users },
  { name: "Finance", href: "/finance", icon: BadgeDollarSign },
  { name: "Reports", href: "/reports", icon: FileBarChart },
  { name: "Documents", href: "/documents", icon: FileCode },
  { name: "Integrations", href: "/integrations", icon: Unplug },
  { name: "divider3", href: "", isDivider: true, label: "Advanced" },
  { name: "Marketing", href: "/marketing", icon: Megaphone },
  { name: "Memory", href: "/memory", icon: Network },
  { name: "Automations", href: "/automations", icon: Cpu },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, setSidebarCollapsed, approvals } = useStore();

  const pendingApprovalsCount = approvals.filter((a) => a.status === "pending").length;

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-white/5 bg-[#09090b] text-neutral-400 transition-all duration-300 z-30 shrink-0",
        sidebarCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Brand Header */}
      <div className="flex h-14 items-center justify-between border-b border-white/[0.04] px-4">
        {!sidebarCollapsed && (
          <Link href="/" className="flex items-center gap-2 font-bold text-white tracking-wider">
            <div className="h-6 w-6 rounded bg-gradient-to-tr from-accent to-amber-300 flex items-center justify-center text-[#030303] text-xs">
              J
            </div>
            <span className="text-sm font-semibold text-white">JenAI Ventures</span>
          </Link>
        )}
        {sidebarCollapsed && (
          <Link href="/" className="mx-auto flex h-6 w-6 items-center justify-center rounded bg-gradient-to-tr from-accent to-amber-300 text-[#030303] text-xs font-bold">
            J
          </Link>
        )}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className={cn(
            "rounded p-1 text-neutral-500 hover:text-white hover:bg-white/5 transition-colors hidden md:block",
            sidebarCollapsed && "mx-auto"
          )}
        >
          {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Nav List */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {navigationItems.map((item, index) => {
          if (item.isDivider) {
            if (sidebarCollapsed) return <div key={`div-${index}`} className="border-t border-white/[0.04] my-4" />;
            return (
              <div key={`div-${index}`} className="text-[10px] font-semibold text-neutral-600 uppercase tracking-widest pl-2 pt-4 pb-1">
                {item.label}
              </div>
            );
          }

          const Icon = item.icon;
          if (!Icon) return null;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center rounded-lg px-2.5 py-2 text-sm transition-all duration-150 relative",
                isActive
                  ? "bg-white/5 text-white font-medium border-l-2 border-accent pl-2"
                  : "hover:bg-white/[0.02] hover:text-neutral-200"
              )}
            >
              <Icon className={cn("h-4 w-4 shrink-0 transition-transform group-hover:scale-105", isActive ? "text-accent" : "text-neutral-500 group-hover:text-neutral-300")} />
              
              {!sidebarCollapsed && <span className="ml-3 truncate">{item.name}</span>}
              
              {/* Badges */}
              {!sidebarCollapsed && item.badge && (
                <span className="ml-auto text-[9px] bg-accent/20 border border-accent/30 text-accent px-1.5 py-0.2 rounded font-semibold tracking-wider">
                  {item.badge}
                </span>
              )}

              {/* Dynamic Notification Badges for Executive AI / Approvals */}
              {!sidebarCollapsed && item.name === "Executive AI" && pendingApprovalsCount > 0 && (
                <span className="ml-auto flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-black pulse-glow-amber">
                  {pendingApprovalsCount}
                </span>
              )}

              {/* Tooltip for Collapsed Sidebar */}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-3 px-2 py-1 rounded bg-neutral-900 border border-white/10 text-white text-xs opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 whitespace-nowrap z-50">
                  {item.name}
                  {item.name === "Executive AI" && pendingApprovalsCount > 0 && ` (${pendingApprovalsCount} approvals)`}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="border-t border-white/[0.04] p-3 text-center">
        {!sidebarCollapsed ? (
          <div className="flex items-center justify-between rounded-lg bg-neutral-950 border border-white/5 p-2">
            <div className="flex items-center gap-2 text-left">
              <div className="h-7 w-7 rounded-full bg-accent/20 border border-accent/20 flex items-center justify-center text-xs font-bold text-accent">
                FA
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-white truncate">Founder Mode</p>
                <p className="text-[10px] text-neutral-500 truncate">demo@jenai.ventures</p>
              </div>
            </div>
            <Link href="/settings" className="text-neutral-500 hover:text-white transition-colors">
              <Settings className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <Link href="/settings" className="mx-auto h-7 w-7 rounded-full bg-accent/20 border border-accent/20 flex items-center justify-center text-xs font-bold text-accent hover:border-accent/40 transition-colors">
            FA
          </Link>
        )}
      </div>
    </aside>
  );
}
