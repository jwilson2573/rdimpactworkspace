import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { impactStages, kpiTeams, KPI_REPORT_DATE, type ImpactStage, type KpiTeam } from "@/data/workspace";

// Live numbers from the R&D KPI Dashboard, fetched through this project's API
// server (which holds the access token). The saved values in workspace.ts are
// only shown while loading or if the dashboard can't be reached, and the UI
// says so explicitly in both cases.

interface KpiSummary {
  reportDate: string;
  generatedAt: string;
  jiraLastSyncAt?: string | null;
  fetchedAt?: string;
  irdFunnel: Record<string, number | string>;
  kpis: { team: string; code: string; name: string; displayValue: string; source: string }[];
}

export type SyncStatus = "loading" | "live" | "error";

interface LiveKpis {
  status: SyncStatus;
  error: string | null;
  reportDate: string;
  syncedAt: string | null;
  stages: ImpactStage[];
  teams: KpiTeam[];
}

const fmtM = (v: number) => `$${v.toFixed(1)}M`;
const fmtDate = (iso: string) => {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return y && m && d ? `${Number(m)}/${Number(d)}/${y}` : iso;
};

export function mergeStages(f: Record<string, number | string>): ImpactStage[] {
  const num = (code: string) => (typeof f[code] === "number" ? (f[code] as number) : undefined);
  return impactStages.map((st) => {
    const parts = st.parts.map((p) => ({ ...p, value: num(p.code) ?? p.value }));
    const headline = { ...st.headline };
    const direct = num(headline.code);
    if (direct !== undefined) headline.value = direct;
    if (st.formulaCodes) {
      const vals = st.formulaCodes.map((c) => parts.find((p) => p.code === c)?.value ?? num(c) ?? 0);
      if (direct === undefined) headline.value = Math.round(vals.reduce((a, b) => a + b, 0) * 100) / 100;
      headline.formula = st.formulaCodes.map((c, i) => `${fmtM(vals[i])} (${c})`).join(" + ");
    }
    if (st.id === "ideas" && typeof f.ideaCount === "number") headline.note = `${f.ideaCount} active ideas`;
    return { ...st, headline, parts };
  });
}

// The dashboard still uses the old Skills Hub / Skills catalog names; show the current registry names.
const renameLegacy = (t: string) =>
  t.replace(/shared on SkillsHub|on SkillsHub/g, (m) => m.replace("SkillsHub", "the Skill Registry and Plugin Registry"))
    .replace(/^SkillsHub$/, "Skill & Plugin Registry")
    .replace(/^Skills catalog$/i, "Skill Registry");

export function mergeTeams(list: KpiSummary["kpis"]): KpiTeam[] {
  const teams: KpiTeam[] = kpiTeams.map((t) => ({ ...t, kpis: t.kpis.map((k) => ({ ...k })) }));
  for (const live of list) {
    let team = teams.find((t) => t.name === live.team);
    if (!team) {
      team = { id: live.team.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name: live.team, kpis: [] };
      teams.push(team);
    }
    const k = team.kpis.find((x) => x.code === live.code);
    if (k) Object.assign(k, { metric: renameLegacy(live.name), value: live.displayValue, source: renameLegacy(live.source) });
    else team.kpis.push({ code: live.code, metric: renameLegacy(live.name), value: live.displayValue, source: renameLegacy(live.source) });
  }
  return teams;
}

const Ctx = createContext<LiveKpis | null>(null);

export function LiveKpisProvider({ children }: { children: ReactNode }) {
  const q = useQuery({
    queryKey: ["kpi-summary"],
    queryFn: async (): Promise<KpiSummary> => {
      const r = await fetch(`${import.meta.env.BASE_URL}api/kpi-summary`);
      const body = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error((body as { error?: string }).error ?? `Request failed (${r.status})`);
      return body as KpiSummary;
    },
    refetchInterval: 10 * 60 * 1000,
    retry: 1,
  });
  const value = useMemo<LiveKpis>(() => {
    if (q.data) {
      return {
        status: "live",
        error: null,
        reportDate: fmtDate(q.data.reportDate),
        syncedAt: q.data.jiraLastSyncAt ?? q.data.generatedAt ?? null,
        stages: mergeStages(q.data.irdFunnel),
        teams: mergeTeams(q.data.kpis),
      };
    }
    return {
      status: q.isError ? "error" : "loading",
      error: q.error ? (q.error as Error).message : null,
      reportDate: KPI_REPORT_DATE,
      syncedAt: null,
      stages: impactStages,
      teams: kpiTeams,
    };
  }, [q.data, q.isError, q.error]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLiveKpis(): LiveKpis {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLiveKpis must be used inside LiveKpisProvider");
  return v;
}
