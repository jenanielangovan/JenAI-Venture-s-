"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, User, Target, Cpu, CheckCircle, Database, Check } from "lucide-react";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export function OnboardingWizard() {
  const { completeOnboarding } = useStore();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [focus, setFocus] = useState("SaaS Micro-products");
  const [goals, setGoals] = useState<string[]>([]);
  const [provider, setProvider] = useState("Anthropic Claude 3.5 Sonnet");
  const [generationLogs, setGenerationLogs] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);

  const goalOptions = [
    "Launch in 24 Hours",
    "Scale to $10k MRR",
    "Automate Sales Outbound",
    "Find Micro-Niche Markets",
    "Solo Founder (No Hires)",
  ];

  const toggleGoal = (goal: string) => {
    setGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  // Simulated Workspace Generation Logs
  useEffect(() => {
    if (generating) {
      const logs = [
        "Analyzing founder objectives...",
        "Scaffolding AI Website Audit Project database...",
        "Scoping CRM pipeline columns (Lead -> Qualified -> Meeting)...",
        "Drafting competitor pricing spreadsheets (PDF summaries)...",
        "Booting Aria-Research and Forge-Builder agents...",
        "Registering local system keyboard bindings...",
        "JenAI Founder Workspace initialized successfully!"
      ];

      logs.forEach((log, index) => {
        setTimeout(() => {
          setGenerationLogs((prev) => [...prev, log]);
          if (index === logs.length - 1) {
            setTimeout(() => {
              completeOnboarding({ name: name || "Founder", focus }, goals, provider);
            }, 1000);
          }
        }, (index + 1) * 700);
      });
    }
  }, [generating, completeOnboarding, name, focus, goals, provider]);

  const handleNext = () => {
    if (step === 4) {
      setGenerating(true);
      setStep(5);
    } else {
      setStep((prev) => prev + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030303] p-4">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-radial-[at_top_right] from-accent/5 via-transparent to-transparent pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#09090b]/80 backdrop-blur-md p-8 shadow-2xl relative overflow-hidden"
      >
        {/* Progress header */}
        {step < 5 && (
          <div className="flex justify-between items-center mb-6">
            <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
              JenAI Setup Wizard
            </span>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`h-1 w-8 rounded-full transition-all duration-300 ${
                    s <= step ? "bg-accent" : "bg-neutral-800"
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* STEP 1: WELCOME */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-tr from-accent to-amber-300 flex items-center justify-center text-[#030303] text-lg font-bold shadow-lg">
                  J
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-gold-gradient mt-4">
                  Welcome to JenAI Ventures
                </h1>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  The mission control center for autonomous entrepreneurship. Boot projects, research niches, build assets, and automate sales outreach using dedicated AI agents.
                </p>
              </div>

              <div className="bg-neutral-900/60 border border-white/[0.03] p-4 rounded-xl space-y-3">
                <div className="flex gap-3 items-start">
                  <Sparkles className="h-4.5 w-4.5 text-accent mt-0.5" />
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    <strong>Autonomous execution</strong>: Tell the AI what you want to build, and watch it structure code, target leads, and prepare CRM deals.
                  </p>
                </div>
              </div>

              <Button variant="accent" onClick={handleNext} className="w-full justify-between">
                <span>Begin Workspace Setup</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          )}

          {/* STEP 2: PROFILE */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-white">Founder Profile</h2>
                <p className="text-xs text-neutral-500">Tell us about yourself so the AI can scope recommendations.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
                    Founder Name
                  </label>
                  <Input
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
                    Core Business Focus
                  </label>
                  <Select value={focus} onChange={(e) => setFocus(e.target.value)}>
                    <option value="SaaS Micro-products">SaaS Micro-products</option>
                    <option value="Productized Agencies">Productized Agencies</option>
                    <option value="Content Creation & Prompts">Content Creation & Prompts</option>
                    <option value="AI Consultancies">AI Consultancies</option>
                  </Select>
                </div>
              </div>

              <Button
                variant="primary"
                onClick={handleNext}
                disabled={!name.trim()}
                className="w-full justify-between"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          )}

          {/* STEP 3: GOALS */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-white">Select Startup Goals</h2>
                <p className="text-xs text-neutral-500">Pick goals you want your AI agents to optimize towards.</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {goalOptions.map((goal) => {
                  const isSelected = goals.includes(goal);
                  return (
                    <button
                      key={goal}
                      onClick={() => toggleGoal(goal)}
                      className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs transition-all cursor-pointer ${
                        isSelected
                          ? "border-accent bg-accent/10 text-white"
                          : "border-white/5 bg-neutral-950 text-neutral-400 hover:border-white/10 hover:text-white"
                      }`}
                    >
                      <span>{goal}</span>
                      {isSelected && <Check className="h-3.5 w-3.5 text-accent" />}
                    </button>
                  );
                })}
              </div>

              <Button
                variant="primary"
                onClick={handleNext}
                disabled={goals.length === 0}
                className="w-full justify-between"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          )}

          {/* STEP 4: PROVIDER SELECTION */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-white">Select Preferred AI Provider</h2>
                <p className="text-xs text-neutral-500">This weights model routing configurations across pipelines.</p>
              </div>

              <div className="space-y-2">
                {[
                  { name: "Anthropic Claude 3.5 Sonnet", desc: "Best for writing, layout formatting, and design." },
                  { name: "OpenAI GPT-4o", desc: "Best for logic reasoning, database parsing, and numbers." },
                  { name: "Google Gemini 1.5 Pro", desc: "Best for parsing large logs and context research." }
                ].map((prov) => {
                  const isSelected = provider === prov.name;
                  return (
                    <button
                      key={prov.name}
                      onClick={() => setProvider(prov.name)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-4.5 text-left transition-all cursor-pointer ${
                        isSelected
                          ? "border-accent bg-accent/[0.03] text-white"
                          : "border-white/5 bg-neutral-950 text-neutral-400 hover:border-white/10"
                      }`}
                    >
                      <Cpu className={`h-5 w-5 mt-0.5 ${isSelected ? "text-accent" : "text-neutral-500"}`} />
                      <div>
                        <p className={`text-xs font-semibold ${isSelected ? "text-white" : "text-neutral-300"}`}>
                          {prov.name}
                        </p>
                        <p className="text-[10px] text-neutral-500 mt-1 leading-normal">{prov.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <Button variant="accent" onClick={handleNext} className="w-full justify-between">
                <span>Generate Founder Workspace</span>
                <Sparkles className="h-4.5 w-4.5" />
              </Button>
            </motion.div>
          )}

          {/* STEP 5: GENERATING WORKSPACE */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 py-6"
            >
              <div className="flex flex-col items-center justify-center text-center space-y-4">
                {/* Rotating database loading ring */}
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-2 border-accent/20 border-t-accent animate-spin" />
                  <Database className="h-6 w-6 text-accent animate-pulse" />
                </div>

                <div className="space-y-1">
                  <h2 className="text-md font-semibold text-white">Setting up JenAI Core</h2>
                  <p className="text-xs text-neutral-500">Spawning background instances and building databases...</p>
                </div>
              </div>

              {/* Logs visual feed */}
              <div className="bg-neutral-950 border border-white/[0.04] p-4 rounded-xl max-h-[160px] overflow-y-auto font-mono text-[9px] text-neutral-400 space-y-1.5 select-none scroll-smooth">
                {generationLogs.map((log, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <span className="text-green-500">&gt;</span>
                    <span className={index === generationLogs.length - 1 ? "text-white font-medium" : ""}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
