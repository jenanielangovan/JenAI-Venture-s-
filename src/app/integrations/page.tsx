"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Unplug, Github, Slack, Database, Calendar, CreditCard, Sparkles, MessageCircle, Mail } from "lucide-react";

export default function Integrations() {
  const [connections, setConnections] = useState<Record<string, boolean>>({
    stripe: true,
    slack: true,
    github: true,
    notion: false,
    hubspot: false,
    gmail: true,
    calendar: false,
  });

  const toggleConnection = (id: string) => {
    setConnections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const integrations = [
    { id: "stripe", name: "Stripe Payment Portal", desc: "Auto-sync invoices, payout status, and subscriptions records.", icon: CreditCard },
    { id: "github", name: "GitHub Repository Sync", desc: "Auto-push compiled Forge-Builder react templates directly to branch.", icon: Github },
    { id: "slack", name: "Slack Alerts Channels", desc: "Push notification milestones, lead conversions, and agent status feeds.", icon: Slack },
    { id: "gmail", name: "Gmail Outreach Outbound", desc: "Dispatch cold pitch email sequences automatically via custom templates.", icon: Mail },
    { id: "notion", name: "Notion Team Workspace", desc: "Sync generated SOPs and business briefs documents into team pages.", icon: Database },
    { id: "hubspot", name: "HubSpot Leads Pipeline", desc: "Reconcile qualified closed-won contacts records into company metrics.", icon: Sparkles }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Unplug className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
            External Connections
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Connected Application Center</h1>
        <p className="text-xs text-neutral-400">
          Link external developer developer keys to enable automated notifications, deployments, and outbound channels.
        </p>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((app) => {
          const isConnected = connections[app.id];
          const Icon = app.icon;

          return (
            <Card key={app.id} className="glass-panel flex flex-col justify-between h-full">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="p-2 rounded-lg bg-neutral-900 border border-white/5 text-accent shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge variant={isConnected ? "success" : "secondary"}>
                    {isConnected ? "CONNECTED" : "DISCONNECTED"}
                  </Badge>
                </div>
                <CardTitle className="text-sm mt-3 tracking-tight text-white">{app.name}</CardTitle>
                <CardDescription className="text-[10px] leading-relaxed mt-1">{app.desc}</CardDescription>
              </CardHeader>
              <CardContent className="pt-2 pb-4">
                <div className="flex items-center justify-between border-t border-white/[0.03] pt-3 text-xs">
                  <span className="text-[9px] text-neutral-500 font-mono">
                    {isConnected ? "Auto-syncing every 5m" : "Sync halted"}
                  </span>
                  <button
                    onClick={() => toggleConnection(app.id)}
                    className={`text-[10px] font-semibold px-2.5 py-1 rounded cursor-pointer transition-colors ${
                      isConnected
                        ? "bg-red-950/40 border border-red-500/20 text-red-400 hover:bg-red-900/40"
                        : "bg-white text-[#030303] hover:bg-neutral-200"
                    }`}
                  >
                    {isConnected ? "Disconnect" : "Connect Account"}
                  </button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
