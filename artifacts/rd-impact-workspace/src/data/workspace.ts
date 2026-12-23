// R&D Impact Hub — single source of truth for all content.
// Edit links, names and KPI values here. Set `url: null` to show "Link to be added".

export const KPI_DASHBOARD_URL = "https://rndkpidashboard.replit.app/";

export type SectionId = "spark" | "build" | "see" | "save" | "strategy";

export interface Nudge {
  /** id of the related resource */
  target: string;
  text: string;
}

export interface Resource {
  id: string;
  name: string;
  section: SectionId;
  useWhen: string;
  url: string | null;
  /** optional extra links shown under the main "Open" button */
  sublinks?: { heading: string; links: { label: string; url: string }[] }[];
  /** optional sub-group within the section */
  subsection?: string;
  /** "hero" = shown inside the top R&D impact panel instead of a section card */
  placement?: "hero";
  /** id of the matching card in another section, shown as "Also listed in …" */
  alsoListed?: string;
  keywords: string[];
  nudges: Nudge[];
}

export interface Section {
  id: SectionId;
  index: string;
  title: string;
  verb: string;
  /** line under the quote on the "Start from what you need to do" buttons */
  tagline: string;
  blurb: string;
}

export interface Kpi {
  code: string;
  metric: string;
  value: string;
  source: string;
  /** resource that feeds this KPI, if one is in the workspace */
  resourceId?: string;
}

export interface KpiTeam {
  id: string;
  name: string;
  kpis: Kpi[];
}

export interface StageMetric {
  code: string;
  label: string;
  /** value in $M */
  value: number;
}

export interface ImpactStage {
  id: string;
  step: number;
  title: string;
  subtitle: string;
  headline: StageMetric & { calculated?: boolean; formula?: string; note?: string };
  parts: StageMetric[];
  /** KPI codes summed into the headline, in display order (used to rebuild the formula from live numbers) */
  formulaCodes?: string[];
  contribute: string;
  fedBy: string[];
}

export interface TeamContact {
  leader: string;
  poc: string | null;
}

export const sections: Section[] = [
  { id: "spark", index: "01", title: "Spark & shape ideas", verb: "I have an idea", tagline: "Spark & shape ideas", blurb: "Get a thought out of your head and in front of people who can help it grow." },
  { id: "build", index: "02", title: "Build & showcase, using AI", verb: "I'm building something", tagline: "Build working prototypes to bring your ideas to life", blurb: "Turn the idea into something people can click, read, and react to, with AI tools that help you build faster." },
  { id: "save", index: "03", title: "Save time, using AI", verb: "I want to save time", tagline: "Save time by deploying and learning new AI-based skills", blurb: "Spend your energy on the challenging work you're here to do." },
  { id: "see", index: "04", title: "Log my impact", verb: "I want my work to count", tagline: "Log your impact so it's part of our R&D KPIs", blurb: "Two minutes of logging is what makes your work visible to the whole firm." },
  { id: "strategy", index: "05", title: "See how we fit in", verb: "How do we fit into the larger strategy?", tagline: "See how we fit in so you can showcase what you've built", blurb: "Understand the larger strategy, and find the right place to showcase what you've built." },
]

export const resources: Resource[] = [
  {
    id: "ideation-dashboard",
    name: "Ideation Dashboard",
    section: "spark",
    useWhen: "Use this when you want to see which ideas are in flight this quarter and where yours stands. It also surfaces areas of client demand, so you can understand them better and bring them into your ideation process.",
    url: "https://ideation-dashboard.replit.app/?tab=in-flight&period=quarter%3A2026-Q4",
    keywords: ["ideas", "pipeline", "in flight", "quarter", "status", "innovation", "client demand", "demand"],
    nudges: [{ target: "ideas-board", text: "Log any new idea on the Ideas Board" }],
  },
  {
    id: "ideas-board",
    name: "Ideas Board",
    section: "spark",
    useWhen: "Use this when you have a new idea, however rough, and want it captured and seen.",
    url: "https://msci.atlassian.net/jira/software/projects/PRDT/boards/6252?filter=&groupBy=custom",
    keywords: ["submit idea", "new idea", "suggest", "proposal", "brainstorm"],
    nudges: [
      { target: "ideation-dashboard", text: "Watch it move on the Ideation Dashboard" },
      { target: "kpi-dashboard", text: "Ideas in the queue count toward the Live R&D Impact KPIs" },
    ],
  },
  {
    id: "scorecards-ideas",
    name: "Solution Group Scorecards",
    section: "spark",
    useWhen: "Understand our firmwide ambitions by solution group to inform your next big idea.",
    url: "https://msci-delivery.replit.app/strategy-execution/scorecards?solution=6",
    alsoListed: "scorecards-strategy",
    keywords: ["scorecards", "solution group", "solution groups", "strategy", "ambitions", "firmwide", "strategy execution"],
    nudges: [],
  },
  {
    id: "prototype-hub",
    name: "Prototype Hub",
    section: "build",
    useWhen: "Use this when you want to publish a prototype or find one to demo to a client.",
    url: "https://msci-prototype-hub.replit.app/",
    keywords: ["prototype", "demo", "app", "showcase", "poc", "proof of concept"],
    nudges: [
      { target: "client-meeting-log", text: "Log the client meeting where you demoed it" },
      { target: "content-studio", text: "Package it with thought leadership or research via Content Studio." },
    ],
  },
  {
    id: "content-studio",
    name: "R&D Content Studio",
    section: "build",
    useWhen: "Use this to grow and manage our pipeline of new research content and thought leadership, including drafting, editing and working through committee reviews.",
    url: "https://msci-rnd-content-studio.replit.app/",
    sublinks: [{
      heading: "Jump straight to a product-line specific content pipeline",
      links: [
        { label: "Private Assets", url: "https://msci.atlassian.net/jira/core/projects/PA/board?filter=&groupBy=none" },
        { label: "Equity Index", url: "https://msci.atlassian.net/jira/core/projects/EQIDXRCP/board?filter=&groupBy=none" },
        { label: "FMR", url: "https://msci.atlassian.net/jira/core/projects/FMR/board?filter=&groupBy=none" },
        { label: "SCEB", url: "https://msci.atlassian.net/jira/core/projects/SCP/board?filter=&groupBy=none" },
      ],
    }],
    keywords: ["write", "paper", "content", "research", "thought leadership", "committee", "review", "publish", "article"],
    nudges: [],
  },
  {
    id: "agent-factory",
    name: "Agent Factory",
    section: "build",
    useWhen: "Use this when you want to build an AI agent.",
    url: "https://dp.msciapps.com/agent-factory-v2-uat/",
    keywords: ["agent", "ai agent", "agentic", "automation", "llm", "factory", "workflow"],
    nudges: [{ target: "prototype-hub", text: "Showcase what you built on Prototype Hub" }],
  },
  {
    id: "idea-to-initiative",
    name: "Move from Idea to Initiative",
    section: "build",
    useWhen: "Use this when your idea is ready to become an initiative.",
    url: null,
    alsoListed: "delivery-dashboard",
    keywords: ["initiative", "idea to initiative", "playbook", "process", "launch", "launches", "roadmap", "in-market", "segments", "launch viewer", "delivery", "in flight", "product lines", "solution groups"],
    nudges: [],
    sublinks: [
      {
        heading: "Understand how the idea to initiative process works",
        links: [{ label: "Product Innovation Operating Playbook", url: "https://onemsci.sharepoint.com/:w:/r/sites/OneMSCIProductLifecycle/_layouts/15/Doc.aspx?sourcedoc=%7B19263C30-DDCB-4648-9C80-582642BE6254%7D&file=Product%20Innovation%20Operating%20Playbook.docx&action=default&mobileredirect=true&share=cQowPCYZy91IRpyAWCZCvmJUEgUDOIu35NjaO_-W_85ak5Fpxg" }],
      },
      {
        heading: "See what initiatives are in-flight across product lines, segments, and solution groups",
        links: [{ label: "Delivery Management System", url: "https://msci-delivery.replit.app/" }],
      },
      {
        heading: "Go straight to launches",
        links: [{ label: "Launch Viewer", url: "https://msci-delivery.replit.app/?roadmapTbc=0&range=year#launch-viewer" }],
      },
    ],
  },
  {
    id: "client-meeting-log",
    name: "R&D Client Meeting Log",
    section: "see",
    useWhen: "Use this when you've just met a client and want the conversation to count.",
    url: "https://onemsci.sharepoint.com/sites/RDDocuments/Lists/RD%20Client%20Meeting%20Log/AllItems.aspx",
    keywords: ["client", "meeting", "sharepoint", "log", "conversation", "feedback", "call"],
    nudges: [
      { target: "prdt-jira", text: "Link follow-ups to an epic on the PRDT Jira board" },
    ],
  },
  {
    id: "prdt-jira",
    name: "PRDT Jira board — epics & flags",
    section: "see",
    useWhen: "Use this when you deliver an epic, raise a flag, or need to show what shipped.",
    url: "https://msci.atlassian.net/jira/software/projects/PRDT/boards/6252",
    keywords: ["jira", "epic", "flag", "ticket", "delivery", "sprint", "blocker"],
    nudges: [
      { target: "kpi-dashboard", text: "Ideas, initiatives and epics in Jira feed the Live R&D Impact KPIs" },
      { target: "client-meeting-log", text: "Reference the client meeting that started it" },
    ],
  },
  {
    id: "rd-quarterly-flags",
    name: "R&D Quarterly Priorities",
    section: "see",
    useWhen: "Use this to see and update your team's flags. Flags are set on a quarterly basis for each R&D team.",
    url: "https://msci.atlassian.net/jira/core/projects/RDPIP/list",
    keywords: ["flags", "quarterly", "priorities", "rdpip", "jira", "team goals", "quarter"],
    nudges: [],
  },
  {
    id: "qbr-app",
    name: "QBR App",
    section: "see",
    useWhen: "Use this to get your team's work into the R&D Quarterly Business Review.",
    url: "https://rand-d-qbr-workspace.replit.app/",
    keywords: ["qbr", "quarterly business review", "quarter", "review", "report"],
    nudges: [],
  },
  {
    id: "kpi-dashboard",
    name: "R&D KPI Dashboard",
    section: "see",
    useWhen: "Use this when you want the full picture of how R&D is moving the firm, by team and quarter.",
    url: KPI_DASHBOARD_URL,
    placement: "hero",
    keywords: ["kpi", "metrics", "scoreboard", "impact", "revenue", "numbers", "report"],
    nudges: [
      { target: "ideas-board", text: "Move the numbers: log your ideas on the Ideas Board" },
      { target: "prdt-jira", text: "Move the numbers: keep epics & flags current in Jira" },
    ],
  },
  {
    id: "skills-hub",
    name: "Skill Registry",
    section: "save",
    useWhen: "Use this to find the list of MSCI-built skills that take repetitive work off your plate.",
    url: "https://prodsec-portal.msciapps.com/skill-registry/skills/list",
    keywords: ["skills", "skill registry", "registry", "save time", "automation", "hours saved", "skills hub", "skillshub", "ai skills"],
    nudges: [],
  },
  {
    id: "knowledge-hub",
    name: "R&D Knowledge Hub",
    section: "save",
    useWhen: "Use this to search for insight into what teams are building and talking about behind the scenes.",
    url: "https://msci.atlassian.net/wiki/spaces/RDH/overview",
    keywords: ["knowledge", "confluence", "wiki", "search", "teams", "what teams are building", "rdh"],
    nudges: [],
  },
  {
    id: "msci-insider",
    name: "MSCI Insider",
    section: "save",
    useWhen: "Use this to get to MSCI information quickly.",
    url: "https://insider.nv.dev.index.msciapps.com/",
    keywords: ["insider", "msci insider", "search", "information"],
    nudges: [],
  },
  {
    id: "skills-catalog",
    name: "Plugin Registry",
    section: "save",
    useWhen: "Use this to find the list of MSCI-built plugins and pick one that fits your work.",
    url: "https://prodsec-portal.msciapps.com/skill-registry/plugins/list",
    keywords: ["plugins", "plugin registry", "registry", "list", "catalog", "skills catalog", "save time"],
    nudges: [],
  },
  {
    id: "ideas-board-triage-skill",
    name: "R&D Ideas Board Triage Skill",
    section: "save",
    useWhen: "Use this skill to triage new ideas on the R&D Ideas Board.",
    url: "https://onemsci-my.sharepoint.com/personal/julia_wilson_msci_com/Documents/Apps/Microsoft%20Teams%20Mailhook/Microsoft%20Teams%20Chat%20Files/EmailMessages_12_2026/rndideasboardtriage_1373287994.zip",
    keywords: ["triage", "ideas board", "skill", "ai", "download"],
    nudges: [{ target: "ideas-board", text: "Triaged ideas live on the Ideas Board" }],
  },
  {
    id: "ideation-plugin",
    name: "Ideation Plugin",
    section: "save",
    useWhen: "Use this plugin to move an idea through the R&D ideation pipeline with AI.",
    url: "https://onemsci.sharepoint.com/sites/SkillsHub/Shared%20Documents/MSCI%20Plugins/rnd-ideation-pipeline.zip",
    keywords: ["ideation", "plugin", "pipeline", "ai", "demo", "video", "download"],
    nudges: [],
    sublinks: [
      {
        heading: "See how it works",
        links: [{ label: "Demo video", url: "https://onemsci-my.sharepoint.com/:v:/g/personal/namita_nair_msci_com/IQARSr2F0kFmTIZ6ObB9ttwwARmIt_x21HzglqhQNbsJOyc?e=8Avco8" }],
      },
    ],
  },
  {
    id: "ideas-council",
    name: "R&D and Product Ideas Council",
    section: "strategy",
    useWhen: "Use this to see who's presenting next at the R&D and Product Ideas Council.",
    url: "https://onemsci.sharepoint.com/sites/RDDocuments/Lists/RD%20Ideas%20Council%20Presenter%20Rota/Next%20Up.aspx",
    keywords: ["ideas council", "council", "present", "rota", "showcase", "product"],
    nudges: [],
  },
  {
    id: "strategy-gap-analyzer",
    name: "Strategy Gap Analyzer",
    section: "strategy",
    useWhen: "Use this to see how your work lines up with the firm's strategy and where the gaps are.",
    url: "https://strategy-gap-analyser.replit.app/",
    keywords: ["strategy", "gap", "analysis", "analyser", "analyzer", "fit"],
    nudges: [],
  },
  {
    id: "delivery-dashboard",
    name: "Delivery Dashboard",
    section: "strategy",
    useWhen: "Use this to see what's in flight and launching across product lines, segments, and solution groups.",
    url: "https://msci-delivery.replit.app/#launch-viewer",
    alsoListed: "idea-to-initiative",
    keywords: ["delivery", "launch", "launches", "launch viewer", "in flight", "segments", "product lines"],
    nudges: [],
  },
  {
    id: "scorecards-strategy",
    name: "Solution Group Scorecards",
    section: "strategy",
    useWhen: "See what we're building and delivering across solution groups.",
    url: "https://msci-delivery.replit.app/strategy-execution/scorecards?solution=6",
    alsoListed: "scorecards-ideas",
    keywords: ["scorecards", "solution group", "solution groups", "delivering", "building", "strategy execution"],
    nudges: [],
  },
];

// Saved snapshot from the R&D KPI Dashboard. The page loads live numbers from the dashboard
// through the API server; these values only show while loading or if the dashboard is unreachable.
export const KPI_REPORT_DATE = "12/16/2026";

// Top-line R&D impact funnel (IR&D KPIs). Values in $M.
export const impactStages: ImpactStage[] = [
  {
    id: "ideas", step: 1, title: "Ideas", subtitle: "Early-stage product ideas owned by R&D",
    headline: { code: "IR&D-4", label: "$ Value of Ideas in the Queue (Not Yet Converted)", value: 628, note: "133 active ideas" },
    parts: [],
    contribute: "Log every idea on the Ideas Board so it counts toward the queue",
    fedBy: ["ideas-board", "ideation-dashboard"],
  },
  {
    id: "pipeline", step: 2, title: "Pipeline", subtitle: "Initiatives in flight — actively being built",
    headline: { code: "IR&D-3 + IR&D-5", label: "Initiative Pipeline Value", value: 172.8, calculated: true, formula: "$100.2M (IR&D-3) + $72.6M (IR&D-5)" },
    parts: [
      { code: "IR&D-5", label: "R&D-Contributed Pipeline", value: 72.6 },
      { code: "IR&D-3", label: "R&D-Originated Pipeline", value: 100.2 },
    ],
    formulaCodes: ["IR&D-3", "IR&D-5"],
    contribute: "Build and demo it on Prototype Hub, and keep your initiative and epics current in Jira",
    fedBy: ["prototype-hub", "prdt-jira"],
  },
  {
    id: "launched", step: 3, title: "Launched", subtitle: "Now live with clients",
    headline: { code: "IR&D-6", label: "Total R&D Contribution to Launched Products", value: 106.4, calculated: true, formula: "$33.1M (IR&D-1) + $73.3M (IR&D-2)" },
    parts: [
      { code: "IR&D-1", label: "R&D-Originated Launched", value: 33.1 },
      { code: "IR&D-2", label: "R&D-Contributed Launched", value: 73.3 },
    ],
    formulaCodes: ["IR&D-1", "IR&D-2"],
    contribute: "Link launches back to the ideas and client meetings that started them",
    fedBy: ["prdt-jira", "client-meeting-log"],
  },
];

// Footnotes explaining how each KPI is calculated and what date range it covers.
// Shown under the value on the Overview, the idea → launch panel and the KPIs-by-team table.
const ird789 = "The share of all Initiatives that count (any stage, not cancelled, Commercial Potential filled in) that touch more than one product line, serve more than one client segment, or are tagged AI-native; there is no date window, as of today.";
export const kpiFootnotes: Record<string, string> = {
  "IR&D-1": "All launched R&D-originated Initiatives (those with the converted-from-idea label), whatever year they launched; current data covers launches from Jul 30, 2024 (Q3 2024) to Dec 17, 2026.",
  "IR&D-2": "All launched R&D-contributed Initiatives (no converted-from-idea label), whatever year they launched; current data covers launches from Q3 2024 to Dec 17, 2026.",
  "IR&D-6": "IR&D-1 + IR&D-2: every launched Initiative from Q3 2024 to Dec 17, 2026 (87 initiatives, $127.31M).",
  "IR&D-3": "A snapshot of R&D-originated Initiatives that are not yet launched (target launch dates Oct 2026 – Mar 2028, some with no date), as of today.",
  "IR&D-5": "A snapshot of R&D-contributed Initiatives that are not yet launched (same date range as IR&D-3), as of today.",
  "IR&D-4": "A snapshot of Ideas currently in an active review status (131 Ideas, created Nov 13, 2025 – Dec 21, 2026), valued at the Commercial Potential midpoint, as of today.",
  "IR&D-7": ird789,
  "IR&D-8": ird789,
  "IR&D-9": ird789,
  "AI&S-1": "Running total of Replit prototypes created by R&D through Q3 2026 (172); not Q3 activity alone.",
  "AI&S-2": "Running total of MSCI Skills and Plugins on the Skill Registry and Plugin Registry through Q3 2026 (200; baseline 25 on Apr 24, 2026).",
  "AI&S-3": "Running total of hours saved by MSCI-owned Skills through Q3 2026 (56,400; baseline 13,750 on Apr 24, 2026).",
};

/** How each team's KPIs are sourced, keyed by team id. */
export const kpiTeamNotes: Record<string, string> = {
  ird: "IR&D KPIs: Jira PRDT, recalculated every hour; Initiatives count only if they aren't cancelled and have Commercial Potential filled in.",
  ais: "AI & Strats: quarterly upload; latest is Q3 2026, uploaded Oct 29, 2026.",
};

export const kpiTeams: KpiTeam[] = [
  {
    id: "ais", name: "AI & Strats", kpis: [
      { code: "AI&S-1", metric: "Replit Prototypes Created by R&D", value: "172", source: "Replit", resourceId: "prototype-hub" },
      { code: "AI&S-2", metric: "# of MSCI Skills and Plugins created by MSCI teams and shared on the Skill Registry and Plugin Registry", value: "200", source: "Skill & Plugin Registry", resourceId: "skills-hub" },
      { code: "AI&S-3", metric: "# of hours saved using Skills", value: "56,400", source: "Skill Registry", resourceId: "skills-hub" },
    ],
  },
  {
    id: "analytics", name: "Analytics P&G", kpis: [
      { code: "An-1", metric: "System Capabilities — % Speedup in Core Calcs", value: "78.0%", source: "Benchmarks" },
      { code: "An-2", metric: "Modularity — # Reviews and % Using Existing Components", value: "96", source: "Committee" },
      { code: "An-3", metric: "Distribution — Time to Market", value: "3", source: "Manual" },
      { code: "An-4", metric: "Governance — # New Agent-First Workflows", value: "18", source: "Catalog" },
      { code: "An-5", metric: "Quality — Errors / Restatements", value: "39", source: "QBR Data" },
      { code: "An-6", metric: "Epics & Flags Delivery", value: "91.7%", source: "Manual", resourceId: "prdt-jira" },
    ],
  },
  {
    id: "ird", name: "IR&D", kpis: [
      { code: "IR&D-1", metric: "$ Value of Products Launched That Originated in R&D", value: "$33.1M", source: "JIRA", resourceId: "prdt-jira" },
      { code: "IR&D-2", metric: "$ Value of R&D-Contributed (Non-Originated) Products Launched", value: "$73.3M", source: "JIRA", resourceId: "prdt-jira" },
      { code: "IR&D-3", metric: "$ Value of Ideas Converted to Initiative", value: "$100.2M", source: "JIRA", resourceId: "ideas-board" },
      { code: "IR&D-4", metric: "$ Value of Ideas in the Queue (Not Yet Converted)", value: "$628.0M", source: "JIRA", resourceId: "ideas-board" },
      { code: "IR&D-5", metric: "$ Value of R&D-Contributed (Non-Originated) Initiatives in the Product Pipeline (Not Yet Launched)", value: "$72.6M", source: "JIRA", resourceId: "prdt-jira" },
      { code: "IR&D-6", metric: "$ Value of Total R&D Contribution to Products Launched", value: "$106.4M", source: "JIRA", resourceId: "prdt-jira" },
      { code: "IR&D-7", metric: "% of R&D Contributed Ideas Touching Multiple Product Lines", value: "24.0%", source: "JIRA", resourceId: "ideas-board" },
      { code: "IR&D-8", metric: "% of R&D Contributed Ideas Touching Multiple Segments", value: "57.3%", source: "JIRA", resourceId: "ideas-board" },
      { code: "IR&D-9", metric: "% of R&D Contributed Ideas That Are AI Native", value: "26.0%", source: "JIRA", resourceId: "ideas-board" },
    ],
  },
  {
    id: "index", name: "Index P&G", kpis: [
      { code: "IX-1", metric: "System Capabilities — F9 Templates Deployed", value: "90", source: "F9 System" },
      { code: "IX-2", metric: "Live Production Index Launches", value: "205", source: "F9 System" },
      { code: "IX-3", metric: "Governance — AI Workflow Automation", value: "9", source: "Catalog" },
      { code: "IX-4", metric: "Quality — Error Rates", value: "2", source: "RRC + Salesforce" },
    ],
  },
  {
    id: "rdqa", name: "OneMSCI R&D Quality & Architecture", kpis: [
      { code: "RDQA-1", metric: "MCP Tool Quality & Readiness", value: "37.1%", source: "Excel" },
      { code: "RDQA-2", metric: "MCP Evaluation Adoption", value: "226", source: "Excel" },
    ],
  },
  {
    id: "sc", name: "S&C P&G", kpis: [
      { code: "S&C-1", metric: "AI-First Data Collection", value: "54.2%", source: "AI-first collection platform" },
      { code: "S&C-2", metric: "Ratings Automation", value: "61.8%", source: "S&C Ratings platform metrics" },
      { code: "S&C-3", metric: "Change Attribution Tools", value: "6", source: "Salesforce + Tools" },
      { code: "S&C-4", metric: "MCP Tool Adoption", value: "10,680", source: "MCP Logs" },
      { code: "S&C-5", metric: "Ratings Modernization Expansion", value: "0", source: "Project Tracking" },
    ],
  },
];

// Who do I go to? — Jira (Ideas Board, Initiatives, Epics & Flags) point of contact per leadership team.
// Set `poc` to a name to fill a placeholder. Displayed sorted by the leader's last name.
export const jiraContactsTopic = "Jira — Ideas Board, Initiatives, Epics & Flags";
export const jiraContactsResourceId = "prdt-jira";

const lastName = (n: string) => n.trim().split(/\s+/).slice(-1)[0];

export const teamContacts: TeamContact[] = ([
  { leader: "Andy Demond", poc: "Greg Recine" },
  { leader: "David Zhang", poc: "Joy Zhang" },
  { leader: "Gabriel Andraos", poc: null },
  { leader: "Andras Bohak", poc: null },
  { leader: "Stuart Doole", poc: null },
  { leader: "Ralph Eissler", poc: null },
  { leader: "Dimitris Melas", poc: "Saurabh Katiyar" },
  { leader: "Rozalia Miklos", poc: null },
  { leader: "Laura Nishikawa", poc: null },
  { leader: "Raina Oberoi", poc: null },
  { leader: "Peter Shepard", poc: "Michael Hayes" },
  { leader: "Gareth Shepherd", poc: null },
  { leader: "Hitendra Varsani", poc: "Ashish Lodh" },
] as TeamContact[]).sort((a, b) => lastName(a.leader).localeCompare(lastName(b.leader)) || a.leader.localeCompare(b.leader));
