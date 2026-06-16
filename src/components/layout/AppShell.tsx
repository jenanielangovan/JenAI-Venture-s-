"use client";

import React, { useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { LiveAgentMonitor } from "./LiveAgentMonitor";
import { InspectorPanel } from "./InspectorPanel";
import { CommandPalette } from "@/components/ui/command-palette";
import { ToastContainer } from "@/components/ui/toast";
import { OnboardingWizard } from "@/components/onboarding/OnboardingWizard";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import { HelpCircle, Keyboard, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { onboardingCompleted, commandPaletteOpen, setCommandPaletteOpen } = useStore();
  const router = useRouter();
  const [showKeyboardHelp, setShowKeyboardHelp] = React.useState(false);

  // Keyboard Navigation Bindings
  useEffect(() => {
    let keyBuffer = "";
    let keyTimeout: NodeJS.Timeout;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs/textareas
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") {
        return;
      }

      // Cmd+K handles elsewhere, but let's intercept G commands
      const key = e.key.toLowerCase();
      
      if (key === "g" || keyBuffer === "g") {
        e.preventDefault();
        if (keyBuffer === "g") {
          // Double 'g' or 'g' + route key
          if (key === "d") { router.push("/"); keyBuffer = ""; }
          else if (key === "p") { router.push("/projects"); keyBuffer = ""; }
          else if (key === "t") { router.push("/tasks"); keyBuffer = ""; }
          else if (key === "e") { router.push("/executive-ai"); keyBuffer = ""; }
          else if (key === "r") { router.push("/research"); keyBuffer = ""; }
          else if (key === "s") { router.push("/settings"); keyBuffer = ""; }
        } else {
          keyBuffer = "g";
          clearTimeout(keyTimeout);
          keyTimeout = setTimeout(() => { keyBuffer = ""; }, 1000); // 1s buffer window
        }
      } else if (key === "n" && keyBuffer !== "g") {
        e.preventDefault();
        // Trigger create project or something similar
        router.push("/projects?create=true");
      } else if (key === "?") {
        e.preventDefault();
        setShowKeyboardHelp((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(keyTimeout);
    };
  }, [router]);

  return (
    <div className="flex h-screen w-screen bg-[#030303] overflow-hidden text-neutral-200 selection:bg-accent/30 selection:text-white relative">
      {/* Dynamic first-time onboarding */}
      {!onboardingCompleted ? (
        <OnboardingWizard />
      ) : (
        <>
          {/* Main Sidebar */}
          <Sidebar />

          {/* Right viewport area */}
          <div className="flex flex-col flex-1 h-full overflow-hidden relative">
            <Header />

            {/* Scrollable page body */}
            <main className="flex-1 overflow-y-auto relative p-6">
              {children}
            </main>
          </div>

          {/* Floating Live Agent Monitor */}
          <LiveAgentMonitor />

          {/* Sliding Inspector Panel */}
          <InspectorPanel />

          {/* Global Search Palette */}
          <CommandPalette />

          {/* Pop-up notifications container */}
          <ToastContainer />

          {/* Keyboard Shortcut Indicator help trigger */}
          <button
            onClick={() => setShowKeyboardHelp(true)}
            className="fixed bottom-6 right-6 z-40 bg-neutral-900 border border-white/10 hover:border-white/20 p-2 rounded-full text-neutral-400 hover:text-white transition-colors cursor-pointer shadow-lg"
            title="Keyboard Shortcuts"
          >
            <Keyboard className="h-4.5 w-4.5" />
          </button>

          {/* Keyboard Help Overlay */}
          <AnimatePresence>
            {showKeyboardHelp && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowKeyboardHelp(false)}
                  className="fixed inset-0 bg-black/70 backdrop-blur-xs"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative z-10 w-full max-w-sm rounded-xl border border-white/10 bg-[#0c0c0f] p-5 shadow-2xl text-neutral-200"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.04] pb-3 mb-3">
                    <h3 className="text-sm font-semibold text-white">Keyboard Shortcuts</h3>
                    <button onClick={() => setShowKeyboardHelp(false)} className="text-neutral-500 hover:text-white transition-colors">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Search Command Palette</span>
                      <kbd className="bg-neutral-900 border border-white/10 px-1.5 py-0.5 rounded text-[10px] text-accent font-semibold font-mono">Ctrl+K</kbd>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Focus Search Input</span>
                      <kbd className="bg-neutral-900 border border-white/10 px-1.5 py-0.5 rounded text-[10px] text-accent font-semibold font-mono">/</kbd>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Go to Dashboard</span>
                      <kbd className="bg-neutral-900 border border-white/10 px-1.5 py-0.5 rounded text-[10px] text-accent font-semibold font-mono">G then D</kbd>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Go to Projects</span>
                      <kbd className="bg-neutral-900 border border-white/10 px-1.5 py-0.5 rounded text-[10px] text-accent font-semibold font-mono">G then P</kbd>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Go to Tasks</span>
                      <kbd className="bg-neutral-900 border border-white/10 px-1.5 py-0.5 rounded text-[10px] text-accent font-semibold font-mono">G then T</kbd>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">New Project Shortcut</span>
                      <kbd className="bg-neutral-900 border border-white/10 px-1.5 py-0.5 rounded text-[10px] text-accent font-semibold font-mono">N</kbd>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Close Overlay / Menu</span>
                      <kbd className="bg-neutral-900 border border-white/10 px-1.5 py-0.5 rounded text-[10px] text-accent font-semibold font-mono">Esc</kbd>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
