// R&D Impact Workspace — single source of truth for all content.
// Edit links, names and KPI values here. Set `url: null` to show "Link to be added".

export const KPI_DASHBOARD_URL = "https://rndkpidashboard.replit.app/";

export type SectionId = "spark" | "build" | "log" | "see";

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
  keywords: string[];
  nudges: Nudge[];
}

export interface Section {
  id: SectionId;
  index: string;
  title: string;
  verb: string;
  blurb: string;
}

export interface Kpi {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta: string;
  /** resource ids that feed this KPI */
  fedBy: string[];
  contribute: string;
}

export interface QbrDeck {
  id: string;
  quarter: string;
  title: string;
  url: string | null;
}

export interface Message {
  id: string;
  date: string;
  title: string;
  summary: string;
  url: string | null;
}

export interface Contact {
  id: string;
  topic: string;
  detail: string;
  name: string | null;
  resourceId?: string;
}

export const sections: Section[] = [
  { id: "spark", index: "01", title: "Spark & shape ideas", verb: "I have an idea", blurb: "Get a thought out of your head and in front of people who can help it grow." },
  { id: "build", index: "02", title: "Build & showcase", verb: "I'm building something", blurb: "Turn the idea into something people can click, read, and react to." },
  { id: "log", index: "03", title: "Log my impact", verb: "I did something that counts", blurb: "Two minutes of logging is what makes your work visible to the whole firm." },
  { id: "see", index: "04", title: "See our impact", verb: "How are we doing?", blurb: "The scoreboard. Everything above rolls up here." },
];

export const resources: Resource[] = [
  {
    id: "ideation-dashboard",
    name: "Ideation Dashboard",
    section: "spark",
    useWhen: "Use this when you want to see which ideas are in flight this quarter and where yours stands.",
    url: "https://ideation-dashboard.replit.app/?tab=in-flight&period=quarter%3A2026-Q4",
    keywords: ["ideas", "pipeline", "in flight", "quarter", "status", "innovation"],
    nudges: [{ target: "ideas-board", text: "Log any new idea on the Ideas Board" }],
  },
  {
    id: "ideas-board",
    name: "Ideas Board",
    section: "spark",
    useWhen: "Use this when you have a new idea, however rough, and want it captured and seen.",
    url: null,
    keywords: ["submit idea", "new idea", "suggest", "proposal", "brainstorm"],
    nudges: [{ target: "ideation-dashboard", text: "Watch it move on the Ideation Dashboard" }],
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
      { target: "content-studio", text: "Package it with a write-up in Content Studio" },
    ],
  },
  {
    id: "content-studio",
    name: "R&D Content Studio",
    section: "build",
    useWhen: "Use this when you need to write up research, draft a one-pager, or prep client-ready material.",
    url: "https://msci-rnd-content-studio.replit.app/",
    keywords: ["write", "paper", "content", "slides", "one-pager", "publish", "article"],
    nudges: [{ target: "prototype-hub", text: "Link the prototype it describes on Prototype Hub" }],
  },
  {
    id: "client-meeting-log",
    name: "R&D Client Meeting Log",
    section: "log",
    useWhen: "Use this when you've just met a client and want the conversation to count.",
    url: "https://onemsci.sharepoint.com/sites/RDDocuments/Lists/RD%20Client%20Meeting%20Log/AllItems.aspx",
    keywords: ["client", "meeting", "sharepoint", "log", "conversation", "feedback", "call"],
    nudges: [
      { target: "prdt-jira", text: "Link follow-ups to an epic on the PRDT Jira board" },
      { target: "kpi-dashboard", text: "This feeds the Live R&D Impact KPIs" },
    ],
  },
  {
    id: "prdt-jira",
    name: "PRDT Jira board — epics & flags",
    section: "log",
    useWhen: "Use this when you deliver an epic, raise a flag, or need to show what shipped.",
    url: "https://msci.atlassian.net/jira/software/projects/PRDT/boards/6252",
    keywords: ["jira", "epic", "flag", "ticket", "delivery", "sprint", "blocker"],
    nudges: [
      { target: "kpi-dashboard", text: "Epics delivered feed the Live R&D Impact KPIs" },
      { target: "client-meeting-log", text: "Reference the client meeting that started it" },
    ],
  },
  {
    id: "kpi-dashboard",
    name: "R&D KPI Dashboard",
    section: "see",
    useWhen: "Use this when you want the full picture of how R&D is moving the firm, by team and quarter.",
    url: KPI_DASHBOARD_URL,
    keywords: ["kpi", "metrics", "scoreboard", "impact", "revenue", "numbers", "report"],
    nudges: [
      { target: "client-meeting-log", text: "Move the numbers: log client meetings" },
      { target: "prdt-jira", text: "Move the numbers: close epics in Jira" },
    ],
  },
];

// SAMPLE FIGURES — replace with live values from the KPI dashboard.
export const kpis: Kpi[] = [
  { id: "ideas", label: "Ideas in flight this quarter", value: 143, delta: "+18 vs Q3", fedBy: ["ideas-board", "ideation-dashboard"], contribute: "Log an idea on the Ideas Board" },
  { id: "prototypes", label: "Prototypes shipped", value: 37, delta: "+9 vs Q3", fedBy: ["prototype-hub"], contribute: "Publish on Prototype Hub" },
  { id: "meetings", label: "Client meetings logged", value: 412, delta: "+61 vs Q3", fedBy: ["client-meeting-log"], contribute: "Log it in the Client Meeting Log" },
  { id: "epics", label: "Epics delivered", value: 86, delta: "+12 vs Q3", fedBy: ["prdt-jira"], contribute: "Close the epic on PRDT Jira" },
  { id: "revenue", label: "Revenue influenced", value: 24.7, prefix: "$", suffix: "M", decimals: 1, delta: "+$3.4M vs Q3", fedBy: ["client-meeting-log", "prdt-jira"], contribute: "Link meetings to epics" },
];

export const qbrDecks: QbrDeck[] = [
  { id: "q4-2026", quarter: "Q4 2026", title: "R&D Quarterly Business Review", url: null },
  { id: "q3-2026", quarter: "Q3 2026", title: "R&D Quarterly Business Review", url: null },
];

// SAMPLE CONTENT — replace with real all-R&D messages.
export const messages: Message[] = [
  { id: "m1", date: "2026-10-05", title: "Q4 kickoff: three bets, one scoreboard", summary: "Where we're focusing this quarter, why client meetings matter more than ever, and how the KPI dashboard will show our progress.", url: null },
  { id: "m2", date: "2026-09-14", title: "What we learned from Q3", summary: "Highlights from the Q3 QBR — the prototypes that landed with clients and the handoffs we need to tighten.", url: null },
  { id: "m3", date: "2026-08-22", title: "Log it or it didn't happen", summary: "A short ask: log every client conversation and link follow-ups to an epic so the firm sees what R&D delivers.", url: null },
];

export const leadershipName = "Ashley";

export const contacts: Contact[] = [
  { id: "ideation", topic: "Ideation & the Ideas Board", detail: "Submitting, shaping, and promoting ideas", name: null, resourceId: "ideas-board" },
  { id: "prototyping", topic: "Prototyping & Prototype Hub", detail: "Publishing and demoing prototypes", name: null, resourceId: "prototype-hub" },
  { id: "content", topic: "R&D Content Studio", detail: "Write-ups, one-pagers, client material", name: null, resourceId: "content-studio" },
  { id: "meetings", topic: "Client Meeting Log", detail: "Access, fields, and what to log", name: null, resourceId: "client-meeting-log" },
  { id: "jira", topic: "Jira, epics & flags", detail: "PRDT board setup and epic hygiene", name: null, resourceId: "prdt-jira" },
  { id: "kpi", topic: "KPI dashboard & metrics", detail: "Definitions and data questions", name: null, resourceId: "kpi-dashboard" },
  { id: "leadership", topic: "QBR & leadership comms", detail: "Quarterly reviews and all-R&D messages", name: "Ashley" },
];
