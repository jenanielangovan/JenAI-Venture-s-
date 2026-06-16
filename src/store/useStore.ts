import { create } from "zustand";

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "review" | "done";
  priority: "high" | "medium" | "low";
  dueDate: string;
  aiScored: boolean;
  assignedAgent?: string;
}

export interface Lead {
  id: string;
  projectId: string;
  name: string;
  email: string;
  company: string;
  stage: "lead" | "qualified" | "meeting" | "proposal" | "won" | "lost";
  value: number;
  lastContact: string;
  notes: string;
  aiSuggestion?: string;
}

export interface DocumentFile {
  id: string;
  projectId: string;
  name: string;
  type: "pdf" | "doc" | "sheet" | "json";
  size: string;
  updatedAt: string;
  aiSummary: string;
}

export interface ApprovalRequest {
  id: string;
  projectId: string;
  title: string;
  type: "outreach" | "publish" | "proposal" | "archive" | "campaign";
  description: string;
  content: string; // Draft text or details
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: "info" | "success" | "warning" | "approval";
  link?: string;
}

export interface AgentRunStep {
  name: string;
  status: "idle" | "running" | "completed" | "error";
  description: string;
}

export interface Project {
  id: string;
  name: string;
  status: "Active" | "Researching" | "Completed" | "Paused";
  revenue: string;
  progress: number;
  lastActivity: string;
  assignedAgents: string[];
  timeline: string;
  riskIndicator: "Low" | "Medium" | "High";
  completionRate: number;
  tags: string[];
  overview: string;
  strategy: string;
  landingUrl?: string;
}

export interface InspectorItem {
  id?: string;
  projectId?: string;
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  dueDate?: string;
  aiScored?: boolean;
  assignedAgent?: string;
  name?: string;
  email?: string;
  company?: string;
  stage?: string;
  value?: number;
  lastContact?: string;
  notes?: string;
  aiSuggestion?: string;
  type?: string;
  size?: string;
  updatedAt?: string;
  aiSummary?: string;
  client?: string;
  amount?: number;
  date?: string;
  revenue?: string;
  progress?: number;
  lastActivity?: string;
  assignedAgents?: string[];
  timeline?: string;
  riskIndicator?: string;
  completionRate?: number;
  tags?: string[];
  overview?: string;
  strategy?: string;
  landingUrl?: string;
}

interface StateStore {
  // Onboarding
  onboardingCompleted: boolean;
  onboardingStep: number;
  founderProfile: { name: string; focus: string } | null;
  businessGoals: string[];
  preferredProvider: string;
  setOnboardingStep: (step: number) => void;
  completeOnboarding: (profile: { name: string; focus: string }, goals: string[], provider: string) => void;

  // Workspace
  activeWorkspace: string;
  availableWorkspaces: string[];
  setActiveWorkspace: (workspace: string) => void;

  // Active Project Context
  activeProjectId: string;
  setActiveProjectId: (id: string) => void;

  // Dashboard & Global Data
  projects: Project[];
  tasks: Task[];
  leads: Lead[];
  documents: DocumentFile[];
  approvals: ApprovalRequest[];
  notifications: Notification[];
  automations: Array<{
    id: string;
    name: string;
    description: string;
    status: "active" | "inactive";
    lastRun: string;
    trigger: string;
    logs: string[];
  }>;
  financials: {
    revenue: number;
    expenses: number;
    cashFlow: number;
    mrrTrend: { month: string; revenue: number; expenses: number }[];
    invoices: Array<{ id: string; client: string; amount: number; status: "paid" | "pending" | "overdue"; date: string }>;
  };

  // Executive AI execution pipeline state
  executiveAIState: {
    currentPrompt: string;
    isExecuting: boolean;
    activeStepIndex: number;
    pipeline: AgentRunStep[];
    logs: string[];
    suggestedPrompts: string[];
    chatHistory: Array<{ sender: "user" | "ai"; text: string; time: string }>;
  };

  // Live Agent Monitor
  agentMonitor: {
    activeAgent: string;
    currentTask: string;
    queuePosition: number;
    lastCompletedAction: string;
    estimatedCompletion: string;
    cpuUsage: number;
    memUsage: number;
    tokensUsed: number;
  };

  // Universal Inspector slide-over
  inspector: {
    isOpen: boolean;
    itemType: "project" | "lead" | "task" | "document" | "invoice" | "memory" | null;
    itemData: InspectorItem | null;
  };

  // UI States
  commandPaletteOpen: boolean;
  sidebarCollapsed: boolean;

  // Actions
  setCommandPaletteOpen: (open: boolean) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  openInspector: (type: "project" | "lead" | "task" | "document" | "invoice" | "memory", data: InspectorItem) => void;
  closeInspector: () => void;
  addTask: (task: Omit<Task, "id" | "aiScored">) => void;
  updateTaskStatus: (taskId: string, status: Task["status"]) => void;
  updateLeadStage: (leadId: string, stage: Lead["stage"]) => void;
  approveRequest: (approvalId: string) => void;
  rejectRequest: (approvalId: string) => void;
  sendPromptToExecutive: (prompt: string) => void;
  toggleAutomation: (id: string) => void;
  markNotificationsAsRead: () => void;
  createProject: (project: Omit<Project, "progress" | "completionRate" | "revenue">) => void;
  runNextAIStep: () => void;
}

export const useStore = create<StateStore>((set, get) => ({
  // Onboarding default
  onboardingCompleted: false,
  onboardingStep: 1,
  founderProfile: null,
  businessGoals: [],
  preferredProvider: "OpenAI GPT-4o",
  setOnboardingStep: (step) => set({ onboardingStep: step }),
  completeOnboarding: (profile, goals, provider) => {
    set({
      founderProfile: profile,
      businessGoals: goals,
      preferredProvider: provider,
      onboardingCompleted: true,
    });
    // Add default notification
    const newNotif: Notification = {
      id: "welcome-notif",
      title: "Onboarding Completed",
      description: `Welcome, ${profile.name}! Your AI Workspace for ${profile.focus} is configured.`,
      time: "Just now",
      read: false,
      type: "success",
    };
    set((state) => ({ notifications: [newNotif, ...state.notifications] }));
  },

  // Workspace default
  activeWorkspace: "JenAI Ventures",
  availableWorkspaces: ["JenAI Ventures", "Alpha Incubator", "Web3 Lab"],
  setActiveWorkspace: (workspace) => set({ activeWorkspace: workspace }),

  // Active project context
  activeProjectId: "ai-website-audit",
  setActiveProjectId: (id) => set({ activeProjectId: id }),

  // Initial projects mock data
  projects: [
    {
      id: "ai-website-audit",
      name: "AI Website Audit Agency",
      status: "Active",
      revenue: "$4,500/mo",
      progress: 65,
      lastActivity: "Sales outreach campaign drafted",
      assignedAgents: ["Aria-Research", "Forge-Builder", "Scout-Sales"],
      timeline: "Jun 1 - Jun 25",
      riskIndicator: "Low",
      completionRate: 65,
      tags: ["Agency", "SEO", "Automation"],
      overview: "An automated agency model that scans client websites, generates detailed PDF performance audits using LLMs, and sends outreach offers.",
      strategy: "Leverage organic Twitter/X outreach + cold emails targeting SaaS founders who raised Seed rounds but have poor page speeds.",
      landingUrl: "https://audit.jenai.ventures",
    },
    {
      id: "ai-resume-studio",
      name: "AI Resume Studio",
      status: "Completed",
      revenue: "$8,200/mo",
      progress: 100,
      lastActivity: "Auto-synced Stripe payout",
      assignedAgents: ["Forge-Builder", "Echo-Marketing"],
      timeline: "Apr 10 - May 15",
      riskIndicator: "Low",
      completionRate: 100,
      tags: ["SaaS", "Resume", "B2C"],
      overview: "A premium B2C SaaS application that parses resumes, analyzes them against job specs, and generates optimized custom CV templates.",
      strategy: "TikTok organic short-form video content demonstrating resume transitions, combined with Reddit community engagement.",
      landingUrl: "https://resumestudio.ai",
    },
    {
      id: "prompt-marketplace",
      name: "Prompt Marketplace",
      status: "Active",
      revenue: "$1,800/mo",
      progress: 45,
      lastActivity: "Testing checkout flows",
      assignedAgents: ["Forge-Builder", "Aria-Research"],
      timeline: "May 20 - Jun 30",
      riskIndicator: "Medium",
      completionRate: 45,
      tags: ["Creator Economy", "AI Prompts"],
      overview: "A marketplace platform for creators to sell validated Midjourney, ChatGPT, and Claude prompts with interactive mock execution screens.",
      strategy: "Recruit 20 high-profile Prompt Engineers on Twitter to launch stores in exchange for 0% commission in the first 3 months.",
      landingUrl: "https://prompts.ventures",
    },
    {
      id: "startup-research-lab",
      name: "Startup Research Lab",
      status: "Researching",
      revenue: "$0",
      progress: 20,
      lastActivity: "Analyzing competitor database",
      assignedAgents: ["Aria-Research"],
      timeline: "Jun 10 - Jul 15",
      riskIndicator: "High",
      completionRate: 20,
      tags: ["Internal", "Database", "AI Insights"],
      overview: "An AI-powered indexing tool that parses ProductHunt, YC directories, and Crunchbase to find underserved micro-SaaS opportunities.",
      strategy: "Run custom scripts to map weekly launch categories, scoring niches based on keyword volume vs competitor domain authority.",
    },
  ],

  // Initial Tasks
  tasks: [
    {
      id: "t1",
      projectId: "ai-website-audit",
      title: "Approve Sales Outreach Copy",
      description: "Review and approve the personalized email draft generated for SaaS companies.",
      status: "todo",
      priority: "high",
      dueDate: "2026-06-16",
      aiScored: true,
      assignedAgent: "Scout-Sales",
    },
    {
      id: "t2",
      projectId: "ai-website-audit",
      title: "Deploy V1 Landing Page",
      description: "Push the generated React + Tailwind landing page code to Vercel.",
      status: "in-progress",
      priority: "high",
      dueDate: "2026-06-18",
      aiScored: true,
      assignedAgent: "Forge-Builder",
    },
    {
      id: "t3",
      projectId: "ai-website-audit",
      title: "Analyze Competitor Pricing Models",
      description: "Research competitor packages (SEO audits, speed reports) and outline the core packages.",
      status: "done",
      priority: "medium",
      dueDate: "2026-06-14",
      aiScored: true,
      assignedAgent: "Aria-Research",
    },
    {
      id: "t4",
      projectId: "ai-resume-studio",
      title: "Optimize Stripe Checkout Flow",
      description: "Reduce churn at checkout by adding one-click Apple Pay integration.",
      status: "done",
      priority: "high",
      dueDate: "2026-06-05",
      aiScored: false,
    },
    {
      id: "t5",
      projectId: "prompt-marketplace",
      title: "Resolve CORS Issues on Assets API",
      description: "Fix asset loading bugs when loading images from S3.",
      status: "in-progress",
      priority: "high",
      dueDate: "2026-06-20",
      aiScored: false,
      assignedAgent: "Forge-Builder",
    },
    {
      id: "t6",
      projectId: "startup-research-lab",
      title: "Draft YC W26 Pitch Deck Structure",
      description: "Utilize GPT-4 to construct a solid 10-slide deck skeleton based on YC standards.",
      status: "todo",
      priority: "medium",
      dueDate: "2026-06-22",
      aiScored: true,
      assignedAgent: "Aria-Research",
    },
  ],

  // Initial CRM Leads
  leads: [
    {
      id: "l1",
      projectId: "ai-website-audit",
      name: "Marcus Aurelius",
      email: "marcus@rome.com",
      company: "StoicSaaS",
      stage: "proposal",
      value: 1200,
      lastContact: "2 hours ago",
      notes: "Extremely interested in website speed audits for their client landing pages.",
      aiSuggestion: "Send proposal template outlining $1,200 retainer for 15 pages audit/mo.",
    },
    {
      id: "l2",
      projectId: "ai-website-audit",
      name: "Sarah Jenkins",
      email: "sarah@cloudflow.io",
      company: "CloudFlow",
      stage: "meeting",
      value: 800,
      lastContact: "1 day ago",
      notes: "Had a 15-minute call. They want automated weekly SEO audit alerts.",
      aiSuggestion: "Follow up with meeting summary and API docs link.",
    },
    {
      id: "l3",
      projectId: "ai-website-audit",
      name: "Elon Musk",
      email: "elon@x.com",
      company: "X.com",
      stage: "lead",
      value: 5000,
      lastContact: "3 days ago",
      notes: "AI spotted Twitter post mentioning poor landing page SEO. Outreach sent.",
      aiSuggestion: "Highlight high mobile load time (4.2s) in the next email thread.",
    },
    {
      id: "l4",
      projectId: "prompt-marketplace",
      name: "Dave Chen",
      email: "dave@promptify.net",
      company: "Promptify",
      stage: "qualified",
      value: 450,
      lastContact: "Yesterday",
      notes: "Creator with 20k followers looking to list Claude prompts bundle.",
      aiSuggestion: "Offer early-creator verification badge to accelerate listing.",
    },
    {
      id: "l5",
      projectId: "ai-website-audit",
      name: "Alex Hormozi",
      email: "alex@acquisition.com",
      company: "Acquisition.com",
      stage: "won",
      value: 2400,
      lastContact: "5 days ago",
      notes: "Signed retainer contract for website optimization auditing.",
    },
  ],

  // Initial Documents
  documents: [
    {
      id: "d1",
      projectId: "ai-website-audit",
      name: "Competitor_SEO_Pricing_Sheet.pdf",
      type: "pdf",
      size: "2.4 MB",
      updatedAt: "2026-06-12",
      aiSummary: "Compares 5 major SEO agency pricing plans. Highlights that competitors charge average of $150 per audit with manual delivery timelines of 3 days. We can disrupt with $19 instant audits.",
    },
    {
      id: "d2",
      projectId: "ai-website-audit",
      name: "Outreach_Email_Templates_V1.json",
      type: "json",
      size: "45 KB",
      updatedAt: "2026-06-15",
      aiSummary: "Includes templates for cold outreach targeting SaaS startups. Features dynamic fields for competitor loading speeds and visual score cards.",
    },
    {
      id: "d3",
      projectId: "ai-website-audit",
      name: "Business_Incorporation_SOP.doc",
      type: "doc",
      size: "1.2 MB",
      updatedAt: "2026-06-08",
      aiSummary: "Detailed standard operating procedure for incorporating a single-member LLC in Delaware, setting up Mercury Bank, and connecting Stripe.",
    },
    {
      id: "d4",
      projectId: "ai-resume-studio",
      name: "Stripe_Integration_Flowchart.sheet",
      type: "sheet",
      size: "680 KB",
      updatedAt: "2026-05-10",
      aiSummary: "Webhook mapping document tracking purchase triggers and subscription renewals for resume credit topups.",
    },
  ],

  // Approvals queue
  approvals: [
    {
      id: "app1",
      projectId: "ai-website-audit",
      title: "Review Outreach Draft for StoicSaaS",
      type: "outreach",
      description: "Sales agent Scout-Sales generated a personalized pitch for Marcus Aurelius (StoicSaaS).",
      content: "Subject: StoicSaaS page speed is losing you customers\n\nHi Marcus,\n\nI noticed StoicSaaS has a mobile load time of 4.5 seconds. For every 1s delay, conversion drops by 7%. We can automatically improve this. Here is a custom audit we ran on your site...",
      status: "pending",
      createdAt: "2026-06-15T18:30:00Z",
    },
    {
      id: "app2",
      projectId: "ai-website-audit",
      title: "Publish Landing Page Code to Vercel",
      type: "publish",
      description: "Forge-Builder finished the landing page. Requesting approval to push to Vercel domain.",
      content: "Branch: release/v1.0.0\nTarget URL: https://audit.jenai.ventures\nCore Modules: Hero, Pricing Calculator, FAQ, Interactive Mock Audit Tool, Stripe checkout link.",
      status: "pending",
      createdAt: "2026-06-15T19:00:00Z",
    },
    {
      id: "app3",
      projectId: "prompt-marketplace",
      title: "Send Creator Partnership Proposal",
      type: "proposal",
      description: "Send automated partnership offer to Dave Chen offering 95% payout share.",
      content: "Deliverable: Custom contract email offering 95% revenue share for the first 30 prompt sales, with active banner placement on prompts.ventures homepage.",
      status: "pending",
      createdAt: "2026-06-15T17:45:00Z",
    },
  ],

  // Financial details
  financials: {
    revenue: 14500,
    expenses: 4200,
    cashFlow: 10300,
    mrrTrend: [
      { month: "Jan", revenue: 4200, expenses: 1500 },
      { month: "Feb", revenue: 5800, expenses: 1800 },
      { month: "Mar", revenue: 7900, expenses: 2200 },
      { month: "Apr", revenue: 9500, expenses: 3100 },
      { month: "May", revenue: 12100, expenses: 3900 },
      { month: "Jun", revenue: 14500, expenses: 4200 },
    ],
    invoices: [
      { id: "INV-001", client: "StoicSaaS", amount: 1200, status: "pending", date: "2026-06-15" },
      { id: "INV-002", client: "Acquisition.com", amount: 2400, status: "paid", date: "2026-06-10" },
      { id: "INV-003", client: "ResumerPro", amount: 450, status: "paid", date: "2026-06-08" },
      { id: "INV-004", client: "SaaSify", amount: 350, status: "overdue", date: "2026-05-25" },
    ],
  },

  // Automations details
  automations: [
    {
      id: "aut1",
      name: "Weekly YC Pitch Scanner",
      description: "Scrapes YC public lists for new SaaS projects matching target niches.",
      status: "active",
      lastRun: "2 hours ago",
      trigger: "Cron: Every Mon 8 AM",
      logs: ["Job started", "Fetched 12 new companies", "Updated target spreadsheet", "Finished"],
    },
    {
      id: "aut2",
      name: "SaaS Lead Enrichment pipeline",
      description: "Auto-scrapes Apollo.io when a new startup is added to database.",
      status: "active",
      lastRun: "30 mins ago",
      trigger: "On project creation",
      logs: ["Enriched StoicSaaS (Marcus Aurelius)", "Found email address", "Syncing to CRM"],
    },
    {
      id: "aut3",
      name: "Morning Founder brief compiler",
      description: "Gathers dashboard metrics, calendar details, and drafts Daily Brief.",
      status: "active",
      lastRun: "10 hours ago",
      trigger: "Cron: Daily 6 AM",
      logs: ["Compiling financials", "Analyzing tasks", "Brief generated successfully"],
    },
    {
      id: "aut4",
      name: "CRM Auto-Sync",
      description: "Syncs qualified leads into HubSpot automatically.",
      status: "inactive",
      lastRun: "3 days ago",
      trigger: "On Lead Won",
      logs: ["HubSpot connection inactive. Sync skipped."],
    },
  ],

  // Executive AI execution pipeline state
  executiveAIState: {
    currentPrompt: "Launch an AI Website Audit Agency",
    isExecuting: false,
    activeStepIndex: 7, // Awaiting Founder Approval
    pipeline: [
      { name: "Goal Accepted", status: "completed", description: "Goal 'Launch an AI Website Audit Agency' parsed." },
      { name: "Project Created", status: "completed", description: "Setup workspace structures and project keys." },
      { name: "Research Running", status: "completed", description: "Scraped competitor pricing, keywords, and trends." },
      { name: "Competitor Analysis", status: "completed", description: "Identified gap in automated instant audits ($19 pricing)." },
      { name: "Pricing Generated", status: "completed", description: "Proposed standard and pro retainer package rates." },
      { name: "Landing Page Drafted", status: "completed", description: "Created Next.js landing page template structure." },
      { name: "Outreach Drafted", status: "completed", description: "Created personalized sales email script." },
      { name: "Founder Approval", status: "running", description: "Awaiting founder approval to launch outreach and deploy landing page." },
      { name: "CRM Initialized", status: "idle", description: "Prepare lead pipelines and customer databases." },
      { name: "Reporting & Handover", status: "idle", description: "Publish operational logs and initial metric graphs." },
    ],
    logs: [
      "[18:05:10] ExecAI: Parsing founder objective: 'Launch an AI Website Audit Agency'",
      "[18:05:15] ExecAI: Spawning Aria-Research for niche validation...",
      "[18:06:40] Aria-Research: Competitor scan completed. SWOT matrix saved to files.",
      "[18:07:00] Aria-Research: Calculated pricing optimization ($19.00 Standard / $99.00 Pro).",
      "[18:07:15] ExecAI: Spawning Forge-Builder for product layout scaffolding...",
      "[18:08:50] Forge-Builder: Next.js frontend code compiled. Saved to git branch release/v1.0.0.",
      "[18:09:12] ExecAI: Spawning Scout-Sales for outreach drafts...",
      "[18:09:35] Scout-Sales: Cold pitch email generated for StoicSaaS and 15 target founders.",
      "[18:09:40] ExecAI: Execution pipeline halted at step 8. Awaiting Founder approval to run outreach & deploy."
    ],
    suggestedPrompts: [
      "Approve outreach & deploy landing page",
      "Revise outreach copy with lower pricing",
      "Add competitor SEO tool feature request",
      "Scale outreach budget to $500",
    ],
    chatHistory: [
      { sender: "user", text: "Launch an AI Website Audit Agency", time: "18:05" },
      { sender: "ai", text: "Objective registered. Setting up the plan. Spawning Aria-Research and Forge-Builder agents.", time: "18:05" },
      { sender: "ai", text: "Research & layout complete. I've generated the Landing Page code and CRM pipelines. I have drafted sales emails for 15 early targets. Please review and approve the outreach templates and the landing page release in the Approval Center.", time: "18:09" },
    ],
  },

  // Live Agent Monitor defaults
  agentMonitor: {
    activeAgent: "Scout-Sales",
    currentTask: "Enriching target list for seed-funded SaaS",
    queuePosition: 1,
    lastCompletedAction: "Generated personalized email copy for StoicSaaS",
    estimatedCompletion: "2 min 15s",
    cpuUsage: 28,
    memUsage: 1420, // 1.4 GB
    tokensUsed: 145800,
  },

  // Notifications defaults
  notifications: [
    {
      id: "n1",
      title: "Approval Required",
      description: "Review and approve the outreach campaign for StoicSaaS.",
      time: "5m ago",
      read: false,
      type: "approval",
      link: "/executive-ai",
    },
    {
      id: "n2",
      title: "AI Completed Research",
      description: "Aria-Research successfully compiled the SWOT analysis sheet.",
      time: "20m ago",
      read: false,
      type: "success",
      link: "/research",
    },
    {
      id: "n3",
      title: "Revenue Milestone",
      description: "AI Resume Studio crossed $8,000 monthly recurring revenue!",
      time: "3h ago",
      read: true,
      type: "success",
    },
    {
      id: "n4",
      title: "Lead Replied",
      description: "Marcus Aurelius from StoicSaaS replied to outreach.",
      time: "5h ago",
      read: false,
      type: "info",
      link: "/crm",
    },
    {
      id: "n5",
      title: "Task Overdue",
      description: "Design Figma logo mockup is 2 days past due date.",
      time: "1d ago",
      read: true,
      type: "warning",
      link: "/tasks",
    },
  ],

  // Inspector Panel defaults
  inspector: {
    isOpen: false,
    itemType: null,
    itemData: null,
  },

  // UI defaults
  commandPaletteOpen: false,
  sidebarCollapsed: false,

  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

  openInspector: (type, data) => set({ inspector: { isOpen: true, itemType: type, itemData: data } }),
  closeInspector: () => set({ inspector: { isOpen: false, itemType: null, itemData: null } }),

  addTask: (newTask) => set((state) => {
    const task: Task = {
      ...newTask,
      id: `task-${Date.now()}`,
      aiScored: true,
    };
    return { tasks: [task, ...state.tasks] };
  }),

  updateTaskStatus: (taskId, status) => set((state) => ({
    tasks: state.tasks.map((t) => (t.id === taskId ? { ...t, status } : t)),
  })),

  updateLeadStage: (leadId, stage) => set((state) => ({
    leads: state.leads.map((l) => (l.id === leadId ? { ...l, stage } : l)),
  })),

  approveRequest: (approvalId) => set((state) => {
    const updated = state.approvals.map((app) => (app.id === approvalId ? { ...app, status: "approved" as const } : app));
    
    // Auto-trigger side effects in our mock state to make it feel reactive!
    const targetApproval = state.approvals.find((a) => a.id === approvalId);
    let taskUpdates = [...state.tasks];
    let leadUpdates = [...state.leads];

    if (targetApproval) {
      if (targetApproval.type === "outreach") {
        // StoicSaaS outreach approved -> update task & lead stage to qualified
        taskUpdates = state.tasks.map((t) => (t.id === "t1" ? { ...t, status: "done" as const } : t));
        leadUpdates = state.leads.map((l) => (l.id === "l1" ? { ...l, stage: "qualified" as const } : l));
      } else if (targetApproval.type === "publish") {
        // Deploy approved -> complete the deploy task
        taskUpdates = state.tasks.map((t) => (t.id === "t2" ? { ...t, status: "done" as const } : t));
      }
    }

    // Add a notifications item
    const notif: Notification = {
      id: `app-notif-${Date.now()}`,
      title: "Action Approved",
      description: `Action "${targetApproval?.title}" has been successfully executed.`,
      time: "Just now",
      read: false,
      type: "success",
    };

    return {
      approvals: updated,
      tasks: taskUpdates,
      leads: leadUpdates,
      notifications: [notif, ...state.notifications],
    };
  }),

  rejectRequest: (approvalId) => set((state) => {
    const updated = state.approvals.map((app) => (app.id === approvalId ? { ...app, status: "rejected" as const } : app));
    const targetApproval = state.approvals.find((a) => a.id === approvalId);
    
    const notif: Notification = {
      id: `app-notif-${Date.now()}`,
      title: "Action Rejected",
      description: `Action "${targetApproval?.title}" has been rejected.`,
      time: "Just now",
      read: false,
      type: "warning",
    };

    return {
      approvals: updated,
      notifications: [notif, ...state.notifications],
    };
  }),

  sendPromptToExecutive: (prompt) => set((state) => {
    const newChatHistory = [
      ...state.executiveAIState.chatHistory,
      { sender: "user" as const, text: prompt, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ];

    // Simulate AI response trigger after a quick typing wait in UI
    const isMainPrompt = prompt.toLowerCase().includes("website audit") || prompt.toLowerCase().includes("launch");
    
    let pipeline = [...state.executiveAIState.pipeline];
    
    if (isMainPrompt) {
      pipeline = pipeline.map(p => ({ ...p, status: "completed" }));
    }

    return {
      executiveAIState: {
        ...state.executiveAIState,
        currentPrompt: prompt,
        chatHistory: newChatHistory,
        pipeline,
      }
    };
  }),

  toggleAutomation: (id) => set((state) => ({
    automations: state.automations.map((aut) => (aut.id === id ? { ...aut, status: aut.status === "active" ? "inactive" : "active" } : aut)),
  })),

  markNotificationsAsRead: () => set((state) => ({
    notifications: state.notifications.map((n) => ({ ...n, read: true })),
  })),

  createProject: (newProj) => set((state) => {
    const p: Project = {
      ...newProj,
      revenue: "$0",
      progress: 0,
      completionRate: 0,
    };
    return {
      projects: [...state.projects, p],
      activeProjectId: p.id,
    };
  }),

  runNextAIStep: () => set((state) => {
    const { pipeline, activeStepIndex, logs } = state.executiveAIState;
    if (activeStepIndex >= pipeline.length) return {};
    
    const nextIndex = activeStepIndex + 1;
    const newPipeline = pipeline.map((step, idx) => {
      if (idx === activeStepIndex) return { ...step, status: "completed" as const };
      if (idx === nextIndex) return { ...step, status: "running" as const };
      return step;
    });

    const stepName = pipeline[activeStepIndex].name;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const logMessage = `[${timestamp}] ExecAI: Finished running step '${stepName}'`;

    return {
      executiveAIState: {
        ...state.executiveAIState,
        activeStepIndex: nextIndex,
        pipeline: newPipeline,
        logs: [...logs, logMessage],
      }
    };
  }),
}));
