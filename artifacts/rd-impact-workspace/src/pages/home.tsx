import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Search, CornerDownLeft, Lightbulb, Hammer, NotebookPen, Gauge, Timer,
  Link2, Sigma, ChevronRight, Globe, FlaskConical, CalendarDays, FileText, Megaphone, Users, Handshake, Compass, X, Command, ChevronDown, Download,
} from "lucide-react";
import {
  sections, resources, kpiFootnotes, kpiTeamNotes, teamContacts, jiraContactsTopic, jiraContactsResourceId, KPI_DASHBOARD_URL,
  type Resource, type SectionId,
} from "@/data/workspace";
import { townHalls, type TownHall } from "@/data/townHall";
import { qbrQuarters, qbrYear, type QbrQuarter, type RecapBlock } from "@/data/qbr";
import { LiveKpisProvider, useLiveKpis } from "@/lib/liveKpis";

const sectionIcon: Record<SectionId, typeof Lightbulb> = { spark: Lightbulb, build: Hammer, see: NotebookPen, save: Timer, strategy: Compass };
const byId = (id: string) => resources.find((r) => r.id === id);
const sectionOf = (id: SectionId) => sections.find((s) => s.id === id)!;

type TabId = "overview" | "impact" | "resources" | "loop" | "people";
const navItems: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "impact", label: "R&D's Impact" },
  { id: "resources", label: "Resources to support you" },
  { id: "loop", label: "Stay in the loop" },
  { id: "people", label: "Who to ask" },
];
const isTab = (h: string): h is TabId => navItems.some((n) => n.id === h);
/** which tab a jump target (resource id, section id or tab id) lives on */
function tabFor(id: string): TabId {
  if (isTab(id)) return id;
  if (sections.some((s) => s.id === id)) return "resources";
  const r = resources.find((x) => x.id === id);
  if (r) return r.placement === "hero" ? "impact" : "resources";
  return "overview";
}
const kpiResource = resources.find((r) => r.placement === "hero");

function readHash(): TabId {
  const h = window.location.hash.replace("#", "");
  return isTab(h) ? h : "overview";
}

function useTabs() {
  const [tab, setTabState] = useState<TabId>(readHash);
  useEffect(() => {
    const onHash = () => setTabState(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const setTab = useCallback((t: TabId) => {
    setTabState(t);
    if (window.location.hash !== `#${t}`) history.pushState(null, "", `#${t}`);
  }, []);
  return { tab, setTab };
}

function useJump(tab: TabId, setTab: (t: TabId) => void) {
  const [hl, setHl] = useState<string | null>(null);
  const t = useRef<number | undefined>(undefined);
  const jump = useCallback((id: string) => {
    const target = tabFor(id);
    if (isTab(id)) {
      setTab(target);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const go = () => {
      const el = document.getElementById(`res-${id}`) ?? document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setHl(null);
      window.clearTimeout(t.current);
      requestAnimationFrame(() => setHl(id));
      t.current = window.setTimeout(() => setHl(null), 3600);
    };
    if (target !== tab) { setTab(target); window.setTimeout(go, 80); }
    else go();
  }, [tab, setTab]);
  return { hl, jump };
}

function CountUp({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1600);
      setV(value * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <span ref={ref}>{v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>;
}

function ExtLink({ url, children, className, testId }: { url: string | null; children: React.ReactNode; className?: string; testId: string }) {
  if (!url)
    return (
      <span data-testid={testId} aria-disabled className={`inline-flex items-center gap-1.5 rounded-full border border-dashed border-foreground/25 px-3 py-1.5 text-xs font-medium text-muted-foreground cursor-not-allowed ${className ?? ""}`}>
        <Link2 className="h-3.5 w-3.5" /> Link to be added
      </span>
    );
  return (
    <a href={url} target="_blank" rel="noreferrer" data-testid={testId}
      className={`group/l inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground transition-all hover:bg-primary hover:text-primary-foreground ${className ?? ""}`}>
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" />
    </a>
  );
}

function Header({ onOpen, active, setTab }: { onOpen: () => void; active: TabId; setTab: (t: TabId) => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 md:px-8">
        <a href="#overview" onClick={(e) => { e.preventDefault(); setTab("overview"); window.scrollTo({ top: 0 }); }} className="flex shrink-0 items-center gap-2.5" data-testid="link-home">
          <span className="flex items-center gap-1 text-[15px] font-bold tracking-tight text-foreground">MSCI <Globe className="h-3.5 w-3.5 text-primary" /></span>
          <span className="hidden h-5 w-px bg-border sm:block" />
          <span className="hidden text-sm font-semibold text-foreground sm:block">R&D Impact Hub</span>
        </a>
        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {navItems.map((n) => (
            <a key={n.id} href={`#${n.id}`} data-testid={`nav-${n.id}`} aria-current={active === n.id ? "page" : undefined}
              onClick={(e) => { e.preventDefault(); setTab(n.id); window.scrollTo({ top: 0 }); }}
              className={`rounded-md border px-2.5 py-1 text-[13px] font-medium transition-colors ${active === n.id ? "border-primary/30 bg-secondary text-secondary-foreground" : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <button onClick={onOpen} data-testid="button-open-finder"
          className="ml-auto flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-[13px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground lg:ml-0">
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline">What are you trying to do?</span>
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px]">⌘K</kbd>
        </button>
      </div>
    </header>
  );
}

/** small explanatory line under a KPI value, keyed by KPI code */
function Footnote({ code, prefix }: { code: string; prefix?: boolean }) {
  const text = kpiFootnotes[code];
  if (!text) return null;
  return (
    <p className="mt-1 text-xs leading-snug text-muted-foreground" data-testid={`text-footnote-${code}`}>
      {prefix && <span className="font-semibold">{code}: </span>}{text}
    </p>
  );
}
function SyncBadge() {
  const { status, reportDate, syncedAt, error } = useLiveKpis();
  const synced = syncedAt ? new Date(syncedAt).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : null;
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-foreground/80" data-testid="text-report-date">
        <CalendarDays className="h-3.5 w-3.5 text-muted-foreground" /> Report date {reportDate}
      </span>
      {status === "live" && (
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground" data-testid="status-kpi-sync" title={synced ? `Jira last synced ${synced}` : undefined}>
          <span className="h-2 w-2 rounded-full bg-[hsl(150_60%_40%)]" /> Live from KPI dashboard
        </span>
      )}
      {status === "loading" && <span className="text-xs text-muted-foreground" data-testid="status-kpi-sync">Syncing with KPI dashboard…</span>}
      {status === "error" && (
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[hsl(38_92%_95%)] px-2.5 py-1.5 text-xs font-medium text-[hsl(30_80%_30%)]" data-testid="status-kpi-sync" title={error ?? undefined}>
          Couldn't reach the KPI dashboard. Showing the saved {reportDate} numbers.
        </span>
      )}
    </span>
  );
}

const headlineCodes = (code: string) => code.split("+").map((c) => c.trim());

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{children}</p>;
}

const stageTone = [
  { badge: "bg-primary text-white", col: "border-[hsl(228_40%_90%)] bg-[hsl(228_45%_97.5%)]", card: "from-[hsl(228_60%_97%)]", value: "text-primary", code: "text-primary", chip: "bg-secondary text-secondary-foreground" },
  { badge: "bg-[hsl(172_70%_36%)] text-white", col: "border-[hsl(168_40%_86%)] bg-[hsl(165_45%_96.5%)]", card: "from-[hsl(165_55%_94%)]", value: "text-[hsl(172_72%_30%)]", code: "text-[hsl(172_72%_30%)]", chip: "bg-[hsl(165_50%_90%)] text-[hsl(172_72%_28%)]" },
  { badge: "bg-[hsl(152_60%_32%)] text-white", col: "border-[hsl(150_35%_86%)] bg-[hsl(145_40%_96.5%)]", card: "from-[hsl(145_45%_93%)]", value: "text-[hsl(152_62%_27%)]", code: "text-[hsl(152_62%_27%)]", chip: "bg-[hsl(145_45%_89%)] text-[hsl(152_62%_25%)]" },
];

function StartRow({ jump }: { jump: (id: string) => void }) {
  return (
    <div>
      <SectionLabel>Start from what you need to do</SectionLabel>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {sections.map((s, i) => {
          const Icon = sectionIcon[s.id];
          return (
            <button key={s.id} onClick={() => jump(s.id)} data-testid={`button-flow-${s.id}`}
              className="card-shadow group relative flex h-full items-center gap-3 rounded-lg border border-border bg-card p-4 text-left transition-colors hover:border-primary/50">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><Icon className="h-4 w-4" /></span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold leading-snug md:text-base">"{s.verb}"</span>
              </span>
              {i < sections.length - 1 && <ChevronRight className="absolute -right-3 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-muted-foreground/60 lg:block" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ImpactHero({ jump, hl }: { jump: (id: string) => void; hl: string | null }) {
  const { stages: impactStages } = useLiveKpis();
  return (
    <section id="impact" className="mx-auto max-w-7xl px-4 pt-6 md:px-8 md:pt-8">
      <div>
        <SectionLabel>R&D's impact</SectionLabel>
        <div id={kpiResource ? `res-${kpiResource.id}` : undefined} data-testid="card-kpi-dashboard"
          className={`card-shadow rounded-xl border border-border bg-card p-4 md:p-6 ${kpiResource && hl === kpiResource.id ? "highlight-pulse" : ""}`}>
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground"><FlaskConical className="h-5 w-5" /></span>
              <div>
                <h2 className="text-xl font-bold tracking-tight md:text-2xl">R&D impact · idea → launch</h2>
                <p className="mt-0.5 text-sm text-muted-foreground">Many of these numbers come straight from the tools you use. Log the work, and it shows up here.</p>
                {kpiTeamNotes.ird && <p className="mt-1 text-xs text-muted-foreground" data-testid="text-ird-source-note">{kpiTeamNotes.ird}</p>}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 md:justify-end">
              <SyncBadge />
              <a href={KPI_DASHBOARD_URL} target="_blank" rel="noreferrer" data-testid="link-open-kpi-dashboard"
                className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-[hsl(229_83%_44%)]">
                Open full KPI dashboard <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-5 grid gap-3 lg:grid-cols-3">
            {impactStages.map((st, i) => {
              const tone = stageTone[i] ?? stageTone[0];
              return (
                <motion.div key={st.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}
                  className={`relative flex flex-col rounded-xl border p-3.5 md:p-4 ${tone.col}`} data-testid={`card-stage-${st.id}`}>
                  {i < impactStages.length - 1 && (
                    <ChevronRight className="absolute -right-[11px] top-5 z-10 hidden h-4 w-4 text-muted-foreground/50 lg:block" />
                  )}
                  <div className="flex items-start gap-2.5">
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-md text-xs font-bold ${tone.badge}`}>{st.step}</span>
                    <div>
                      <p className="text-sm font-semibold leading-tight">Stage {st.step} · {st.title}</p>
                      <p className="text-xs text-muted-foreground">{st.subtitle}</p>
                    </div>
                  </div>
                  <div className={`mt-3 rounded-lg border border-border bg-gradient-to-b to-card p-4 ${tone.card}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-semibold ${tone.code}`}>{st.headline.code}</span>
                      {st.headline.calculated && (
                        <span className="flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"><Sigma className="h-3 w-3" /> Calculated</span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-foreground/80">{st.headline.label}</p>
                    <p className={`font-num mt-1.5 text-4xl font-bold ${tone.value}`} data-testid={`text-stage-value-${st.id}`}>
                      $<CountUp value={st.headline.value} decimals={st.headline.value % 1 ? 1 : 0} />M
                    </p>
                    {st.headline.formula && <p className={`mt-1 text-xs font-medium ${tone.value}`}>= {st.headline.formula}</p>}
                    {st.headline.note && <p className="mt-1 text-xs text-muted-foreground">{st.headline.note}</p>}
                    {headlineCodes(st.headline.code).length === 1 && <Footnote code={st.headline.code} />}
                  </div>
                  {st.parts.length > 0 && (
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                      {st.parts.map((p) => (
                        <div key={p.code} className="rounded-lg border border-border bg-card p-3" data-testid={`card-stage-part-${p.code}`}>
                          <div className="flex items-center justify-between gap-1">
                            <span className={`text-[11px] font-semibold ${tone.code}`}>{p.code}</span>
                            <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${tone.chip}`}>Stage {st.step}</span>
                          </div>
                          <p className="mt-1 text-xs leading-snug text-muted-foreground">{p.label}</p>
                          <p className="font-num mt-1 text-xl font-bold">${p.value.toFixed(1)}M</p>
                          <Footnote code={p.code} />
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto pt-3">
                    <div className="border-t border-dashed border-foreground/15 pt-3">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">How you contribute</span>
                      <p className="mt-1 text-sm text-foreground/85">{st.contribute}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {st.fedBy.map((f) => (
                          <button key={f} onClick={() => jump(f)} data-testid={`button-stage-feeder-${st.id}-${f}`}
                            className="rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-foreground/80 transition-colors hover:border-primary hover:text-primary">
                            {byId(f)?.name.split(" —")[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <TeamKpis jump={jump} />
          <KpiNudges jump={jump} />
        </div>
      </div>
    </section>
  );
}

function KpiNudges({ jump }: { jump: (id: string) => void }) {
  if (!kpiResource || kpiResource.nudges.length === 0) return null;
  return (
    <div className="mt-5 flex flex-col gap-2 border-t border-border pt-4 md:flex-row md:flex-wrap md:items-center md:gap-x-5">
      <span className="text-[11px] font-bold uppercase tracking-widest text-primary">Don't forget</span>
      {kpiResource.nudges.map((n) => (
        <button key={n.target} onClick={() => jump(n.target)}
          className="group/n inline-flex items-center gap-1.5 text-left text-sm text-foreground/85 hover:text-primary">
          {n.text}
          <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/n:translate-x-1" />
        </button>
      ))}
    </div>
  );
}

function TeamKpis({ jump, bare }: { jump: (id: string) => void; bare?: boolean }) {
  const { teams: kpiTeams } = useLiveKpis();
  const [team, setTeam] = useState(kpiTeams[0].id);
  const t = kpiTeams.find((x) => x.id === team) ?? kpiTeams[0];
  return (
    <div className={bare ? "" : "mt-6 border-t border-border pt-5"}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">All KPIs by team</span>
        <div className="flex flex-wrap gap-0.5 rounded-md border border-border p-0.5" role="tablist">
          {kpiTeams.map((x) => (
            <button key={x.id} role="tab" aria-selected={team === x.id} onClick={() => setTeam(x.id)} data-testid={`tab-kpi-team-${x.id}`}
              className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${team === x.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
              {x.name}
            </button>
          ))}
        </div>
      </div>
      {kpiTeamNotes[team] && <p className="mt-2 text-xs text-muted-foreground" data-testid={`text-team-note-${team}`}>{kpiTeamNotes[team]}</p>}
      <AnimatePresence mode="wait">
        <motion.div key={team} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }}
          className="mt-3 overflow-hidden rounded-lg border border-border">
          <div className="hidden grid-cols-[110px_1fr_120px_190px] gap-4 bg-muted/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground md:grid">
            <span>KPI</span><span>Metric</span><span className="text-right">Value</span><span>Source</span>
          </div>
          {t.kpis.map((k) => (
            <div key={k.code} data-testid={`row-kpi-${k.code}`}
              className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-t border-border px-4 py-2.5 first:border-t-0 transition-colors hover:bg-muted/40 md:grid-cols-[110px_1fr_120px_190px] md:items-center md:first:border-t">
              <span className="text-xs font-semibold text-primary md:text-sm">{k.code}</span>
              <span className="font-num row-span-2 self-center text-right text-lg font-bold md:order-3 md:row-span-1 md:text-base">{k.value}</span>
              <span className="text-sm text-foreground/90 md:order-2">
                {k.metric}
                <Footnote code={k.code} />
              </span>
              <span className="flex items-center gap-2 text-xs text-muted-foreground md:order-4">
                {k.source}
                {k.resourceId && (
                  <button onClick={() => jump(k.resourceId!)} data-testid={`button-kpi-source-${k.code}`}
                    className="rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-foreground/80 transition-colors hover:border-primary hover:text-primary">
                    {byId(k.resourceId)?.name.split(" —")[0]}
                  </button>
                )}
              </span>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ResourceCard({ r, hl, jump, i }: { r: Resource; hl: string | null; jump: (id: string) => void; i: number }) {
  return (
    <motion.article id={`res-${r.id}`} data-testid={`card-resource-${r.id}`}
      initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.08 }}
      className={`group flex flex-col rounded-xl border border-border bg-card p-5 transition-all card-shadow hover:border-primary/40 md:p-6 ${hl === r.id ? "highlight-pulse" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-bold">{r.name}</h3>
        {r.url || r.sublinks ? <span className="h-2 w-2 mt-2.5 rounded-full bg-[hsl(150_60%_40%)]" title="Live link" /> : <span className="h-2 w-2 mt-2.5 rounded-full bg-muted-foreground/40" title="Link to be added" />}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.useWhen}</p>
      {r.alsoListed && byId(r.alsoListed) && (
        <button onClick={() => jump(r.alsoListed!)} data-testid={`button-also-listed-${r.id}`}
          className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-dashed border-primary/40 px-2.5 py-1 text-[11px] font-medium text-primary transition-colors hover:bg-secondary">
          <Link2 className="h-3 w-3" /> Also listed in {sectionOf(byId(r.alsoListed)!.section).title}
        </button>
      )}
      {r.nudges.length > 0 && (
        <div className="mt-4 space-y-1.5 border-l-2 border-primary/70 pl-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary">Don't forget</span>
          {r.nudges.map((n) => {
            const t = byId(n.target);
            return (
              <button key={n.target} onClick={() => jump(n.target)} data-testid={`button-nudge-${r.id}-${n.target}`}
                className="group/n flex w-full items-center gap-2 text-left text-sm text-foreground/85 hover:text-primary">
                <span className="flex-1">{n.text}</span>
                <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{t && (t.placement === "hero" ? "Impact" : sectionOf(t.section).title.split(" ")[0])}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/n:translate-x-1" />
              </button>
            );
          })}
        </div>
      )}
      {(r.url || !r.sublinks) && <div className="mt-5 pt-1"><ExtLink url={r.url} testId={`link-resource-${r.id}`}>Open {r.name.split(" —")[0]}</ExtLink></div>}
      {r.sublinks?.map((g, gi) => (
        <div key={g.heading} className={`border-t border-border pt-3 ${gi === 0 && !r.url ? "mt-5" : "mt-4"}`}>
          <p className="text-xs font-medium text-muted-foreground">{g.heading}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {g.links.map((l) => (
              <a key={l.label} href={l.url} target="_blank" rel="noreferrer" data-testid={`link-sub-${r.id}-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs font-medium text-foreground/80 transition-colors hover:border-primary hover:text-primary">
                {l.label} <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      ))}
    </motion.article>
  );
}

function NeedSection({ id, hl, jump }: { id: SectionId; hl: string | null; jump: (id: string) => void }) {
  const s = sectionOf(id);
  const Icon = sectionIcon[id];
  const items = resources.filter((r) => r.section === id && r.placement !== "hero");
  const main = items.filter((r) => !r.subsection);
  const subs = [...new Set(items.map((r) => r.subsection).filter((x): x is string => !!x))];
  return (
    <section id={id} className={`mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16 ${hl === id ? "" : ""}`}>
      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <motion.div initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-center gap-3">
            <span className="font-num text-sm text-primary">{s.index}</span>
            <span className="h-px flex-1 bg-border" />
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <p className="mt-4 text-sm font-medium italic text-muted-foreground">"{s.verb}"</p>
          <h2 className="font-display mt-1 text-2xl font-bold md:text-[26px]">{s.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.blurb}</p>
        </motion.div>
        <div className="space-y-8">
          <div className={`grid gap-4 ${main.length > 1 ? "md:grid-cols-2" : ""}`}>
            {main.map((r, i) => <ResourceCard key={r.id} r={r} hl={hl} jump={jump} i={i} />)}
          </div>
          {subs.map((name) => {
            const group = items.filter((r) => r.subsection === name);
            return (
              <div key={name} id={`sub-${name.toLowerCase().replace(/\s+/g, "-")}`} data-testid={`subsection-${name.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="mb-3 flex items-center gap-2">
                  <NotebookPen className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">{name}</h3>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <p className="mb-4 text-sm text-muted-foreground">Two minutes of logging is what makes your work visible to the whole firm.</p>
                <div className={`grid gap-4 ${group.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {group.map((r, i) => <ResourceCard key={r.id} r={r} hl={hl} jump={jump} i={i} />)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Collaborate({ jump }: { jump: (id: string) => void }) {
  return (
    <section id="collaborate" className="mx-auto max-w-7xl px-4 pt-10 md:px-8 md:pt-12">
      <div className="relative overflow-hidden rounded-xl bg-primary px-6 py-6 text-primary-foreground md:px-8" data-testid="banner-collaborate">
        <Handshake className="absolute -bottom-10 left-[55%] h-36 w-36 opacity-10" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-3xl">
            <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><Users className="h-4 w-4" /> Collaborate</span>
            <p className="font-display mt-2 text-xl font-bold leading-tight md:text-2xl">Someone else might be working on your problem right now.</p>
            <p className="mt-2 text-sm opacity-90">Before you start from scratch: scan the ideas in flight and the prototypes already built. Find a match, reach out, and build it together.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button onClick={() => jump("ideation-dashboard")} data-testid="button-collab-ideas" className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground transition-transform hover:-translate-y-0.5">Browse ideas in flight</button>
            <button onClick={() => jump("prototype-hub")} data-testid="button-collab-prototypes" className="rounded-full border border-primary-foreground/50 px-4 py-2 text-sm font-semibold transition-transform hover:-translate-y-0.5">See prototypes</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function fmtDate(d: string) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function RecapBlockView({ b }: { b: RecapBlock }) {
  if (typeof b === "string") return <p>{b}</p>;
  if ("heading" in b) return <p className="pt-1 font-display text-base font-bold text-foreground">{b.heading}</p>;
  const List = b.ordered ? "ol" : "ul";
  return (
    <List className={`space-y-2 pl-5 ${b.ordered ? "list-decimal" : "list-disc"} marker:text-primary`}>
      {b.items.map((it, i) => <li key={i} className="pl-1">{it}</li>)}
    </List>
  );
}

function QuarterCard({ q, featured, i }: { q: QbrQuarter; featured: boolean; i: number }) {
  const [expanded, setExpanded] = useState(false);
  const r = q.recap;
  const preview = r ? r.paragraphs.filter((b) => typeof b === "string").slice(0, 2) : [];
  return (
    <motion.article initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ delay: i * 0.06 }}
      className={`grid gap-6 rounded-xl border bg-card p-5 md:p-7 lg:grid-cols-[260px_1fr] ${featured ? "border-primary/60 shadow-[0_18px_40px_-28px_hsl(226_60%_18%/.6)]" : "border-border"}`}
      data-testid={`card-quarter-${q.id}`}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className={`font-display grid h-16 w-16 shrink-0 place-items-center rounded-xl text-center text-sm font-bold leading-tight whitespace-pre-line ${featured ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>{q.quarter.replace(" ", "\n")}</span>
          <div>
            {featured && <span className="text-[11px] font-bold uppercase tracking-widest text-primary">Most recent QBR</span>}
            <p className="font-display text-lg font-bold leading-tight">{q.deck.title}</p>
          </div>
        </div>
        {q.deck.url ? (
          <a href={q.deck.url} target="_blank" rel="noreferrer" data-testid={`link-qbr-deck-${q.id}`}
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[hsl(229_83%_44%)]">
            <Download className="h-4 w-4" /> Open QBR deck
          </a>
        ) : (
          <ExtLink url={null} testId={`link-qbr-deck-${q.id}`}>Open</ExtLink>
        )}
        {q.extraFiles?.map((f, k) => (
          <a key={f.url} href={f.url} target="_blank" rel="noreferrer" data-testid={`link-qbr-extra-${q.id}-${k}`}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:border-primary">
            <Download className="h-4 w-4 text-primary" /> {f.title}
          </a>
        ))}
      </div>
      <div className="min-w-0">
        {r ? (
          <>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <Megaphone className="h-4 w-4 text-primary" />
              <span className="font-semibold text-foreground">{r.from}</span>
              <span>to all R&D</span>
              <span className="font-num">{fmtDate(r.date)}</span>
            </div>
            <h3 className="font-display mt-2 text-xl font-bold leading-snug md:text-2xl">{r.subject}</h3>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-foreground/85">
              {(expanded ? r.paragraphs : preview).map((b, idx) => <RecapBlockView key={idx} b={b} />)}
            </div>
            <button onClick={() => setExpanded((e) => !e)} data-testid={`button-toggle-recap-${q.id}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
              {expanded ? "Show less" : "Read full message"}
              <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>
          </>
        ) : (
          <div className="flex h-full min-h-24 items-center rounded-xl border border-dashed border-foreground/25 p-5 text-sm text-muted-foreground">
            Recap message to be added.
          </div>
        )}
      </div>
    </motion.article>
  );
}

function TownHallCard({ t }: { t: TownHall }) {
  const [expanded, setExpanded] = useState(false);
  const d = new Date(t.date + "T00:00:00");
  const summary = t.sections[0];
  const takeaways = t.sections[1];
  const Points = ({ pts }: { pts: TownHall["sections"][number]["points"] }) => (
    <ul className="space-y-2.5 pl-5 list-disc marker:text-primary">
      {pts.map((pt, i) => <li key={i} className="pl-1"><span className="font-semibold text-foreground">{pt.lead}</span> {pt.text}</li>)}
    </ul>
  );
  return (
    <article className="grid gap-6 rounded-xl border border-primary/60 bg-card p-5 shadow-[0_18px_40px_-28px_hsl(226_60%_18%/.6)] md:p-7 lg:grid-cols-[260px_1fr]" data-testid={`card-townhall-${t.id}`}>
      <div className="flex items-start gap-3">
        <span className="font-display grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-primary text-center text-sm font-bold leading-tight text-primary-foreground whitespace-pre-line">
          {d.toLocaleDateString("en-US", { month: "short" })}{"\n"}{d.getDate()}
        </span>
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary">Town Hall</span>
          <p className="font-display text-lg font-bold leading-tight">{t.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground font-num">{fmtDate(t.date)}</p>
        </div>
      </div>
      <div className="min-w-0 text-[15px] leading-relaxed text-foreground/85">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Users className="h-4 w-4 text-primary" /> Executive summary & takeaways
        </div>
        {takeaways && (
          <>
            <h3 className="font-display mt-2 text-xl font-bold leading-snug text-foreground md:text-2xl">{takeaways.heading}</h3>
            <div className="mt-3"><Points pts={takeaways.points} /></div>
          </>
        )}
        {summary && expanded && (
          <>
            <h3 className="font-display mt-6 text-lg font-bold text-foreground">{summary.heading}</h3>
            <div className="mt-3"><Points pts={summary.points} /></div>
          </>
        )}
        {summary && (
          <button onClick={() => setExpanded((e) => !e)} data-testid={`button-toggle-townhall-${t.id}`}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
            {expanded ? "Show less" : "Read what Henry said"}
            <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
    </article>
  );
}

function Loop() {
  const [latest, ...older] = qbrQuarters;
  const years = Array.from(new Set(older.map(qbrYear)));
  const [year, setYear] = useState(years[0] ?? "");
  const shown = older.filter((q) => qbrYear(q) === year);
  return (
    <section id="loop" className="bg-muted/60 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
        <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Same message, every desk</span>
        <h2 className="font-display mt-1 text-2xl font-bold md:text-[26px]">Stay in the loop</h2>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><FileText className="h-4 w-4 text-primary" /> Town Hall takeaways, Quarterly Business Review decks, and the all-R&D recap that goes with each one.</p>
        <div className="mt-8 space-y-4">
          {townHalls.map((t) => <TownHallCard key={t.id} t={t} />)}
          <QuarterCard q={latest} featured i={0} />
        </div>
        {years.length > 0 && (
          <div className="mt-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-display text-lg font-bold">Earlier quarters, by year</p>
              <div className="inline-flex w-fit rounded-full border border-border bg-card p-1" role="tablist" aria-label="QBR year">
                {years.map((y) => (
                  <button key={y} role="tab" aria-selected={y === year} onClick={() => setYear(y)} data-testid={`button-qbr-year-${y}`}
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${y === year ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                    {y} <span className={`ml-1 text-xs font-medium ${y === year ? "text-primary-foreground/80" : "text-muted-foreground/70"}`}>{older.filter((q) => qbrYear(q) === y).length}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 space-y-4">
              <AnimatePresence mode="popLayout" initial={false}>
                {shown.map((q, i) => <QuarterCard key={q.id} q={q} featured={false} i={i} />)}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function People({ jump }: { jump: (id: string) => void }) {
  return (
    <section id="people" className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
      <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">No more guessing</span>
      <h2 className="font-display mt-1 text-2xl font-bold md:text-[26px]">Who do I go to?</h2>
      <div className="mt-10">
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg font-bold">{jiraContactsTopic}</p>
              <p className="text-xs text-muted-foreground">Your team's point of contact, by leadership team</p>
            </div>
            <button onClick={() => jump(jiraContactsResourceId)} data-testid="button-contact-jump-jira"
              className="inline-flex w-fit items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-primary hover:text-primary-foreground">
              Go to the Jira board <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-[1fr_1fr] gap-4 border-b border-border bg-muted/40 px-5 py-2 text-[11px] uppercase tracking-wider text-muted-foreground">
            <span>Leadership team</span><span>Point of contact</span>
          </div>
          {teamContacts.map((c, i) => {
            const slug = c.leader.toLowerCase().replace(/\s+/g, "-");
            return (
              <motion.div key={c.leader} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}
                className="grid grid-cols-[1fr_1fr] items-center gap-4 border-b border-border px-5 py-3 last:border-0 transition-colors hover:bg-muted/50" data-testid={`row-contact-${slug}`}>
                <span className="text-sm font-medium">{c.leader}'s team</span>
                {c.poc ? (
                  <span className="flex items-center gap-2 text-sm font-semibold" data-testid={`text-contact-${slug}`}>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{c.poc.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>{c.poc}
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-sm text-muted-foreground" data-testid={`text-contact-${slug}`}>
                    <span className="h-8 w-8 shrink-0 rounded-full border border-dashed border-foreground/30" />Name to be added
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Finder({ open, onClose, jump }: { open: boolean; onClose: () => void; jump: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return resources;
    const words = t.split(/\s+/);
    return resources
      .map((r) => {
        const hay = [r.name, r.useWhen, sectionOf(r.section).title, sectionOf(r.section).verb, ...r.keywords].join(" ").toLowerCase();
        const score = words.reduce((a, w) => a + (hay.includes(w) ? 1 : 0), 0) + (r.name.toLowerCase().includes(t) ? 2 : 0);
        return { r, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.r);
  }, [q]);
  useEffect(() => { setSel(0); }, [q]);
  useEffect(() => { if (open) { setQ(""); setTimeout(() => inputRef.current?.focus(), 30); } }, [open]);
  const choose = (r: Resource, openLink: boolean) => {
    onClose();
    if (openLink && r.url) window.open(r.url, "_blank", "noreferrer");
    else setTimeout(() => jump(r.id), 120);
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-start justify-center bg-foreground/30 p-4 pt-[12vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div initial={{ y: -12, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: -8, scale: 0.98 }} onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card shadow-2xl" role="dialog" aria-label="Quick tool finder">
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="h-5 w-5 text-primary" />
              <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} data-testid="input-finder"
                placeholder="Describe what you want to do — e.g. log a client call"
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
                  if (e.key === "Enter" && results[sel]) choose(results[sel], e.metaKey || e.ctrlKey);
                  if (e.key === "Escape") onClose();
                }}
                className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground" />
              <button onClick={onClose} data-testid="button-close-finder" className="rounded p-1 text-muted-foreground hover:bg-muted"><X className="h-4 w-4" /></button>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <div className="p-8 text-center">
                  <p className="font-display text-lg font-bold">Nothing matches that yet.</p>
                  <p className="mt-1 text-sm text-muted-foreground">Try a verb: idea, demo, client, epic, numbers.</p>
                </div>
              )}
              {results.map((r, i) => (
                <button key={r.id} onMouseEnter={() => setSel(i)} onClick={() => choose(r, false)} data-testid={`finder-result-${r.id}`}
                  className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition-colors ${i === sel ? "bg-muted" : ""}`}>
                  <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${i === sel ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                    {(() => { const I = sectionIcon[r.section]; return <I className="h-4 w-4" />; })()}
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center gap-2 text-sm font-semibold">{r.name}{!r.url && <span className="text-[10px] font-normal text-muted-foreground">link to be added</span>}</span>
                    <span className="block text-xs text-muted-foreground">{r.useWhen}</span>
                  </span>
                  {i === sel && <CornerDownLeft className="mt-2 h-4 w-4 text-muted-foreground" />}
                </button>
              ))}
            </div>
            <div className="flex gap-4 border-t border-border bg-muted/50 px-4 py-2 text-[11px] text-muted-foreground">
              <span>Enter: jump to tool</span><span className="flex items-center gap-1"><Command className="h-3 w-3" />+Enter: open in new tab</span><span>Esc: close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Overview({ jump }: { jump: (id: string) => void }) {
  const { stages: impactStages } = useLiveKpis();
  const latest = qbrQuarters[0];
  const named = teamContacts.filter((c) => c.poc).length;
  return (
    <>
      <section id="overview" className="mx-auto max-w-7xl px-4 pt-6 md:px-8 md:pt-8">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold tracking-tight md:text-[28px]">R&D Impact Hub</h1>
          <p className="mt-1 text-sm text-muted-foreground">Find the right tool, showcase your impact, and see how we are moving the firm.</p>
        </motion.div>
        <div className="mt-6"><StartRow jump={jump} /></div>

        <div className="mt-8">
          <div className="mb-3 flex items-end justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">R&D's impact at a glance</p>
              <SyncBadge />
            </div>
            <button onClick={() => jump("impact")} data-testid="button-overview-impact"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              See all KPIs <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {impactStages.map((st, i) => {
              const tone = stageTone[i] ?? stageTone[0];
              return (
                <button key={st.id} onClick={() => jump("impact")} data-testid={`button-overview-stage-${st.id}`}
                  className={`card-shadow group flex flex-col rounded-xl border p-4 text-left transition-colors hover:border-primary/50 ${tone.col}`}>
                  <span className="flex items-center gap-2">
                    <span className={`grid h-6 w-6 place-items-center rounded-md text-[11px] font-bold ${tone.badge}`}>{st.step}</span>
                    <span className="text-sm font-semibold">{st.title}</span>
                    <span className="text-xs text-muted-foreground">· {st.subtitle}</span>
                  </span>
                  <span className={`font-num mt-3 text-3xl font-bold ${tone.value}`}>
                    $<CountUp value={st.headline.value} decimals={st.headline.value % 1 ? 1 : 0} />M
                  </span>
                  <span className="mt-0.5 text-xs text-muted-foreground">{st.headline.label}</span>
                  {st.headline.formula && <span className={`mt-1 text-xs font-medium ${tone.value}`}>= {st.headline.formula}</span>}
                  {st.headline.note && <span className="mt-1 text-xs text-muted-foreground">{st.headline.note}</span>}
                  {headlineCodes(st.headline.code).map((c, _i, all) => <Footnote key={c} code={c} prefix={all.length > 1} />)}
                </button>
              );
            })}
          </div>
          {kpiTeamNotes.ird && <p className="mt-2 text-xs text-muted-foreground" data-testid="text-overview-ird-note">{kpiTeamNotes.ird}</p>}
          <div className="card-shadow mt-5 rounded-xl border border-border bg-card p-4 md:p-6" data-testid="card-overview-team-kpis">
            <TeamKpis jump={jump} bare />
            <KpiNudges jump={jump} />
          </div>
        </div>
      </section>

      <Collaborate jump={jump} />

      <section className="mx-auto max-w-7xl px-4 pt-8 pb-14 md:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <button onClick={() => jump("loop")} data-testid="button-overview-loop"
            className="card-shadow group flex flex-col rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/50 md:p-6">
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Megaphone className="h-4 w-4 text-primary" /> Stay in the loop · {latest.quarter}</span>
            <span className="mt-2 text-lg font-bold">{latest.recap?.subject ?? latest.deck.title}</span>
            {latest.recap && <span className="mt-1 line-clamp-2 text-sm text-muted-foreground">{latest.recap.paragraphs.find((b): b is string => typeof b === "string")}</span>}
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Read the recap and open the QBR deck <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </button>
          <button onClick={() => jump("people")} data-testid="button-overview-people"
            className="card-shadow group flex flex-col rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/50 md:p-6">
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Users className="h-4 w-4 text-primary" /> Who to ask</span>
            <span className="mt-2 text-lg font-bold">{jiraContactsTopic}</span>
            <span className="mt-1 text-sm text-muted-foreground">Find your team's point of contact. {named} of {teamContacts.length} leadership teams have a named contact.</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Find your contact <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </button>
        </div>
      </section>
    </>
  );
}

function ResourcesTab({ hl, jump }: { hl: string | null; jump: (id: string) => void }) {
  return (
    <div id="resources">
      <div className="mx-auto max-w-7xl px-4 pt-6 md:px-8 md:pt-8">
        <h1 className="text-2xl font-bold tracking-tight md:text-[28px]">Resources to support you</h1>
        <p className="mt-1 text-sm text-muted-foreground">The tools to spark ideas, build and save time with AI, log your impact, and see how we fit into the larger strategy.</p>
        <div className="mt-6"><StartRow jump={jump} /></div>
      </div>
      {sections.map((s) => <NeedSection key={s.id} id={s.id} hl={hl} jump={jump} />)}
    </div>
  );
}

export default function Home() {
  const { tab, setTab } = useTabs();
  const { hl, jump } = useJump(tab, setTab);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      else if (e.key === "/" && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); setOpen(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <LiveKpisProvider>
    <div className="min-h-[100dvh] bg-background">
      <Header onOpen={() => setOpen(true)} active={tab} setTab={setTab} />
      <main key={tab} data-testid={`tab-panel-${tab}`}>
        {tab === "overview" && <Overview jump={jump} />}
        {tab === "impact" && <div className="pb-14"><ImpactHero jump={jump} hl={hl} /></div>}
        {tab === "resources" && <ResourcesTab hl={hl} jump={jump} />}
        {tab === "loop" && <Loop />}
        {tab === "people" && <People jump={jump} />}
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <span className="flex flex-col gap-1 md:flex-row md:items-center md:gap-3">
            <span className="font-display font-bold text-foreground">R&D Impact Hub</span>
            <span className="hidden h-4 w-px bg-border md:block" />
            <span data-testid="text-footer-feedback">
              Share your feedback and ideas on what else we need to include here with{" "}
              <a href="mailto:julia.wilson@msci.com" className="font-medium text-primary hover:underline" data-testid="link-footer-feedback">julia.wilson@msci.com</a>.
            </span>
          </span>
          <span>Forgot a tool? Press <kbd className="font-num rounded bg-muted px-1.5 py-0.5 text-xs">⌘K</kbd> or <kbd className="font-num rounded bg-muted px-1.5 py-0.5 text-xs">/</kbd> anywhere.</span>
        </div>
      </footer>
      <Finder open={open} onClose={() => setOpen(false)} jump={jump} />
    </div>
    </LiveKpisProvider>
  );
}
