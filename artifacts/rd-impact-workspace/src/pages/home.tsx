import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Search, CornerDownLeft, Lightbulb, Hammer, NotebookPen, Gauge,
  Link2, Sigma, ChevronRight, FileText, Megaphone, Users, Handshake, X, Command, ChevronDown, Download,
} from "lucide-react";
import {
  sections, resources, impactStages, kpiTeams, KPI_REPORT_DATE, teamContacts, jiraContactsTopic, jiraContactsResourceId, KPI_DASHBOARD_URL,
  type Resource, type SectionId,
} from "@/data/workspace";
import { qbrQuarters, type QbrQuarter } from "@/data/qbr";

const sectionIcon: Record<SectionId, typeof Lightbulb> = { spark: Lightbulb, build: Hammer, log: NotebookPen, see: Gauge };
const byId = (id: string) => resources.find((r) => r.id === id);
const sectionOf = (id: SectionId) => sections.find((s) => s.id === id)!;

const navItems = [
  { id: "impact", label: "Impact" },
  ...sections.map((s) => ({ id: s.id, label: s.title.split(" ")[0] })),
  { id: "loop", label: "Stay in the loop" },
  { id: "people", label: "Who to ask" },
];

function useJump() {
  const [hl, setHl] = useState<string | null>(null);
  const t = useRef<number | undefined>(undefined);
  const jump = useCallback((id: string) => {
    const el = document.getElementById(`res-${id}`) ?? document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    setHl(null);
    window.clearTimeout(t.current);
    requestAnimationFrame(() => setHl(id));
    t.current = window.setTimeout(() => setHl(null), 3600);
  }, []);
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
      className={`group/l inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground transition-all hover:bg-primary hover:-translate-y-0.5 ${className ?? ""}`}>
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/l:translate-x-0.5 group-hover/l:-translate-y-0.5" />
    </a>
  );
}

function Header({ onOpen, active }: { onOpen: () => void; active: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-8">
        <a href="#impact" className="flex items-center gap-2.5 shrink-0" data-testid="link-home">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-secondary font-display text-sm font-extrabold text-accent">R&D</span>
          <span className="hidden font-display text-base font-bold sm:block">Impact Workspace</span>
        </a>
        <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {navItems.map((n) => (
            <a key={n.id} href={`#${n.id}`} data-testid={`nav-${n.id}`}
              className={`relative rounded-full px-3 py-1.5 text-sm transition-colors ${active === n.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {active === n.id && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-muted" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              {n.label}
            </a>
          ))}
        </nav>
        <button onClick={onOpen} data-testid="button-open-finder"
          className="ml-auto flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-muted-foreground transition-all hover:border-primary hover:text-foreground lg:ml-0">
          <Search className="h-4 w-4" />
          <span className="hidden sm:inline">What are you trying to do?</span>
          <kbd className="font-num rounded bg-muted px-1.5 py-0.5 text-[10px]">⌘K</kbd>
        </button>
      </div>
    </header>
  );
}

function ImpactHero({ jump }: { jump: (id: string) => void }) {
  return (
    <section id="impact" className="px-4 pt-6 md:px-8 md:pt-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-secondary text-secondary-foreground">
        <div className="scoreboard-grid absolute inset-0" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/30 blur-3xl" />
        <div className="relative p-6 md:p-12">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">
              <span className="live-dot h-2 w-2 rounded-full bg-accent" /> Live R&D Impact
            </span>
            <span className="rounded-full border border-accent/60 px-3 py-1 text-xs font-medium text-accent" data-testid="text-report-date">
              R&D KPI Dashboard · Report date {KPI_REPORT_DATE}
            </span>
          </motion.div>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
              className="font-display text-4xl font-extrabold leading-[0.95] md:text-6xl lg:text-7xl">
              Every idea, demo and meeting <span className="text-accent">moves this board.</span>
            </motion.h1>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="space-y-4 lg:pb-2">
              <p className="text-base text-secondary-foreground/75 md:text-lg">
                This is how R&D is moving the firm. Many of these numbers come straight from the tools you use — log the work, and it shows up here.
              </p>
              <a href={KPI_DASHBOARD_URL} target="_blank" rel="noreferrer" data-testid="link-open-kpi-dashboard"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground transition-transform hover:-translate-y-0.5">
                Open full KPI dashboard <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
            </motion.div>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {impactStages.map((st, i) => (
              <motion.div key={st.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.1 }}
                className="relative flex flex-col rounded-2xl border border-secondary-foreground/15 bg-secondary-foreground/[0.04] p-4 md:p-5" data-testid={`card-stage-${st.id}`}>
                {i < impactStages.length - 1 && (
                  <ChevronRight className="absolute -right-4 top-7 z-10 hidden h-5 w-5 text-secondary-foreground/40 lg:block" />
                )}
                <div className="flex items-start gap-3">
                  <span className={`font-num grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-bold ${i === 2 ? "bg-accent text-accent-foreground" : i === 1 ? "bg-primary text-primary-foreground" : "bg-secondary-foreground/15 text-secondary-foreground"}`}>{st.step}</span>
                  <div>
                    <p className="font-display text-lg font-bold leading-tight">Stage {st.step} · {st.title}</p>
                    <p className="text-xs text-secondary-foreground/60">{st.subtitle}</p>
                  </div>
                </div>
                <div className="mt-4 rounded-xl border border-secondary-foreground/15 bg-secondary p-4 transition-colors hover:bg-[hsl(226_55%_22%)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-num text-xs text-primary">{st.headline.code}</span>
                    {st.headline.calculated && (
                      <span className="flex items-center gap-1 rounded-full bg-secondary-foreground/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-secondary-foreground/70"><Sigma className="h-3 w-3" /> Calculated</span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-secondary-foreground/80">{st.headline.label}</p>
                  <p className="font-num mt-2 text-4xl font-semibold text-accent md:text-5xl" data-testid={`text-stage-value-${st.id}`}>
                    $<CountUp value={st.headline.value} decimals={st.headline.value % 1 ? 1 : 0} />M
                  </p>
                  {st.headline.formula && <p className="font-num mt-1 text-xs text-secondary-foreground/60">= {st.headline.formula}</p>}
                  {st.headline.note && <p className="mt-1 text-xs text-secondary-foreground/60">{st.headline.note}</p>}
                </div>
                {st.parts.length > 0 && (
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {st.parts.map((p) => (
                      <div key={p.code} className="rounded-xl border border-secondary-foreground/10 p-3" data-testid={`card-stage-part-${p.code}`}>
                        <span className="font-num text-[11px] text-primary">{p.code}</span>
                        <p className="mt-1 text-xs leading-snug text-secondary-foreground/75">{p.label}</p>
                        <p className="font-num mt-1.5 text-xl font-semibold text-secondary-foreground">${p.value.toFixed(1)}M</p>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-auto pt-4">
                  <div className="border-t border-secondary-foreground/15 pt-3">
                    <span className="text-[11px] uppercase tracking-wider text-secondary-foreground/50">How you contribute</span>
                    <p className="mt-1 text-sm text-secondary-foreground/85">{st.contribute}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {st.fedBy.map((f) => (
                        <button key={f} onClick={() => jump(f)} data-testid={`button-stage-feeder-${st.id}-${f}`}
                          className="rounded-full bg-secondary-foreground/10 px-2 py-0.5 text-[11px] text-secondary-foreground/85 transition-colors hover:bg-primary hover:text-primary-foreground">
                          {byId(f)?.name.split(" —")[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <TeamKpis jump={jump} />
        </div>
      </div>
    </section>
  );
}

function TeamKpis({ jump }: { jump: (id: string) => void }) {
  const [team, setTeam] = useState(kpiTeams[0].id);
  const t = kpiTeams.find((x) => x.id === team)!;
  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-secondary-foreground/60">All KPIs by team</span>
        <div className="flex flex-wrap gap-1.5" role="tablist">
          {kpiTeams.map((x) => (
            <button key={x.id} role="tab" aria-selected={team === x.id} onClick={() => setTeam(x.id)} data-testid={`tab-kpi-team-${x.id}`}
              className={`relative rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${team === x.id ? "text-accent-foreground" : "text-secondary-foreground/75 hover:text-secondary-foreground"}`}>
              {team === x.id && <motion.span layoutId="kpi-team-pill" className="absolute inset-0 -z-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="relative">{x.name}</span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={team} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}
          className="mt-4 overflow-hidden rounded-2xl border border-secondary-foreground/15">
          <div className="hidden grid-cols-[110px_1fr_120px_170px] gap-4 bg-secondary-foreground/5 px-5 py-2 text-[11px] uppercase tracking-wider text-secondary-foreground/50 md:grid">
            <span>KPI</span><span>Metric</span><span className="text-right">Value</span><span>Source</span>
          </div>
          {t.kpis.map((k) => (
            <div key={k.code} data-testid={`row-kpi-${k.code}`}
              className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-t border-secondary-foreground/10 px-5 py-3 first:border-t-0 md:grid-cols-[110px_1fr_120px_170px] md:items-center md:first:border-t">
              <span className="font-num text-xs text-primary md:text-sm">{k.code}</span>
              <span className="font-num row-span-2 self-center text-right text-xl font-semibold text-accent md:order-3 md:row-span-1 md:text-lg">{k.value}</span>
              <span className="text-sm text-secondary-foreground/90 md:order-2">{k.metric}</span>
              <span className="flex items-center gap-2 text-xs text-secondary-foreground/60 md:order-4">
                {k.source}
                {k.resourceId && (
                  <button onClick={() => jump(k.resourceId!)} data-testid={`button-kpi-source-${k.code}`}
                    className="rounded-full bg-secondary-foreground/10 px-2 py-0.5 text-[11px] text-secondary-foreground/85 transition-colors hover:bg-primary hover:text-primary-foreground">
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

function FlowStrip({ jump }: { jump: (id: string) => void }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 md:px-8">
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Start from what you need to do</p>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {sections.map((s, i) => {
          const Icon = sectionIcon[s.id];
          return (
            <button key={s.id} onClick={() => jump(s.id)} data-testid={`button-flow-${s.id}`}
              className="group relative flex items-center gap-3 rounded-xl border border-border bg-card p-3 text-left transition-all hover:-translate-y-0.5 hover:border-primary">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-muted text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><Icon className="h-4 w-4" /></span>
              <span>
                <span className="block text-sm font-semibold">"{s.verb}"</span>
                <span className="block text-xs text-muted-foreground">{s.title}</span>
              </span>
              {i < 3 && <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-primary md:block" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ResourceCard({ r, hl, jump, i }: { r: Resource; hl: string | null; jump: (id: string) => void; i: number }) {
  return (
    <motion.article id={`res-${r.id}`} data-testid={`card-resource-${r.id}`}
      initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: i * 0.08 }}
      className={`group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-[0_14px_30px_-18px_hsl(226_60%_18%/.5)] md:p-6 ${hl === r.id ? "highlight-pulse" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-xl font-bold md:text-2xl">{r.name}</h3>
        {r.url ? <span className="h-2 w-2 mt-2.5 rounded-full bg-[hsl(150_60%_40%)]" title="Live link" /> : <span className="h-2 w-2 mt-2.5 rounded-full bg-muted-foreground/40" title="Link to be added" />}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.useWhen}</p>
      {r.nudges.length > 0 && (
        <div className="mt-4 space-y-1.5 border-l-2 border-primary/70 pl-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary">Don't forget</span>
          {r.nudges.map((n) => {
            const t = byId(n.target);
            return (
              <button key={n.target} onClick={() => jump(n.target)} data-testid={`button-nudge-${r.id}-${n.target}`}
                className="group/n flex w-full items-center gap-2 text-left text-sm text-foreground/85 hover:text-primary">
                <span className="flex-1">{n.text}</span>
                <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{t && sectionOf(t.section).title.split(" ")[0]}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/n:translate-x-1" />
              </button>
            );
          })}
        </div>
      )}
      <div className="mt-5 pt-1"><ExtLink url={r.url} testId={`link-resource-${r.id}`}>Open {r.name.split(" —")[0]}</ExtLink></div>
    </motion.article>
  );
}

function NeedSection({ id, hl, jump }: { id: SectionId; hl: string | null; jump: (id: string) => void }) {
  const s = sectionOf(id);
  const Icon = sectionIcon[id];
  const items = resources.filter((r) => r.section === id);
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
          <h2 className="font-display mt-1 text-3xl font-extrabold md:text-4xl">{s.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.blurb}</p>
        </motion.div>
        <div className={`grid gap-4 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
          {items.map((r, i) => <ResourceCard key={r.id} r={r} hl={hl} jump={jump} i={i} />)}
        </div>
      </div>
    </section>
  );
}

function fmtDate(d: string) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function QuarterCard({ q, featured, i }: { q: QbrQuarter; featured: boolean; i: number }) {
  const [expanded, setExpanded] = useState(false);
  const r = q.recap;
  const preview = r ? r.paragraphs.slice(0, 2) : [];
  return (
    <motion.article initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ delay: i * 0.06 }}
      className={`grid gap-6 rounded-2xl border bg-card p-5 md:p-7 lg:grid-cols-[260px_1fr] ${featured ? "border-primary/60 shadow-[0_18px_40px_-28px_hsl(226_60%_18%/.6)]" : "border-border"}`}
      data-testid={`card-quarter-${q.id}`}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className={`font-display grid h-16 w-16 shrink-0 place-items-center rounded-xl text-center text-sm font-extrabold leading-tight whitespace-pre-line ${featured ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>{q.quarter.replace(" ", "\n")}</span>
          <div>
            {featured && <span className="text-[11px] font-bold uppercase tracking-widest text-primary">Most recent</span>}
            <p className="font-display text-lg font-bold leading-tight">{q.deck.title}</p>
          </div>
        </div>
        {q.deck.url ? (
          <a href={q.deck.url} target="_blank" rel="noreferrer" data-testid={`link-qbr-deck-${q.id}`}
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary">
            <Download className="h-4 w-4" /> Open QBR deck
          </a>
        ) : (
          <ExtLink url={null} testId={`link-qbr-deck-${q.id}`}>Open</ExtLink>
        )}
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
            <h3 className="font-display mt-2 text-2xl font-extrabold leading-snug md:text-3xl">{r.subject}</h3>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-foreground/85">
              {(expanded ? r.paragraphs : preview).map((p, idx) => <p key={idx}>{p}</p>)}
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

function Loop() {
  const [showAll, setShowAll] = useState(false);
  const [latest, ...older] = qbrQuarters;
  return (
    <section id="loop" className="bg-muted/60 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
        <span className="text-xs font-bold uppercase tracking-widest text-primary">Same message, every desk</span>
        <h2 className="font-display mt-2 text-3xl font-extrabold md:text-5xl">Stay in the loop</h2>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><FileText className="h-4 w-4 text-primary" /> Quarterly Business Review decks and the all-R&D recap that goes with each one.</p>
        <div className="mt-8 space-y-4">
          <QuarterCard q={latest} featured i={0} />
          <AnimatePresence initial={false}>
            {showAll && older.map((q, i) => <QuarterCard key={q.id} q={q} featured={false} i={i + 1} />)}
          </AnimatePresence>
        </div>
        {older.length > 0 && (
          <button onClick={() => setShowAll((v) => !v)} data-testid="button-toggle-all-quarters"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-primary">
            {showAll ? "Show most recent only" : `See all quarters (${qbrQuarters.length})`}
            <ChevronDown className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
    </section>
  );
}

function People({ jump }: { jump: (id: string) => void }) {
  return (
    <section id="people" className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
      <span className="text-xs font-bold uppercase tracking-widest text-primary">No more guessing</span>
      <h2 className="font-display mt-2 text-3xl font-extrabold md:text-5xl">Who do I go to?</h2>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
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
        <div className="relative overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground md:p-8">
          <Handshake className="absolute -bottom-6 -right-6 h-40 w-40 opacity-15" />
          <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><Users className="h-4 w-4" /> Collaborate</span>
          <p className="font-display mt-4 text-3xl font-extrabold leading-tight">Someone across the org is probably working on your problem right now.</p>
          <p className="mt-4 text-sm opacity-90">Before you start from scratch: scan the ideas in flight and the prototypes already built. Find a match, reach out, and build it together.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button onClick={() => jump("ideation-dashboard")} data-testid="button-collab-ideas" className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground transition-transform hover:-translate-y-0.5">Browse ideas in flight</button>
            <button onClick={() => jump("prototype-hub")} data-testid="button-collab-prototypes" className="rounded-full border border-primary-foreground/50 px-4 py-2 text-sm font-semibold transition-transform hover:-translate-y-0.5">See prototypes</button>
          </div>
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
        <motion.div className="fixed inset-0 z-50 flex items-start justify-center bg-secondary/50 p-4 pt-[12vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div initial={{ y: -12, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: -8, scale: 0.98 }} onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl" role="dialog" aria-label="Quick tool finder">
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

export default function Home() {
  const { hl, jump } = useJump();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("impact");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
      else if (e.key === "/" && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); setOpen(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach((n) => { const el = document.getElementById(n.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-[100dvh] bg-background">
      <Header onOpen={() => setOpen(true)} active={active} />
      <main>
        <ImpactHero jump={jump} />
        <FlowStrip jump={jump} />
        {sections.map((s) => <NeedSection key={s.id} id={s.id} hl={hl} jump={jump} />)}
        <Loop />
        <People jump={jump} />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <span className="font-display font-bold text-foreground">R&D Impact Workspace</span>
          <span>Forgot a tool? Press <kbd className="font-num rounded bg-muted px-1.5 py-0.5 text-xs">⌘K</kbd> or <kbd className="font-num rounded bg-muted px-1.5 py-0.5 text-xs">/</kbd> anywhere.</span>
        </div>
      </footer>
      <Finder open={open} onClose={() => setOpen(false)} jump={jump} />
    </div>
  );
}
