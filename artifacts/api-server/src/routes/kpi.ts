import { Router, type IRouter } from "express";
import { logger } from "../lib/logger";

// Proxies the R&D KPI Dashboard's read-only summary so the Impact Hub always
// shows the dashboard's latest numbers. The dashboard is a private deployment,
// so requests carry a Production external access token (KPI_DASHBOARD_TOKEN).

const DEFAULT_URL = "https://rndkpidashboard.replit.app/api/kpi-summary";
const CACHE_MS = 5 * 60 * 1000;

interface KpiSummary {
  reportDate: string;
  generatedAt: string;
  jiraLastSyncAt?: string | null;
  irdFunnel: Record<string, number | string>;
  kpis: { team: string; code: string; name: string; displayValue: string; source: string }[];
}

let cache: { at: number; data: KpiSummary } | null = null;

function isSummary(x: unknown): x is KpiSummary {
  const s = x as KpiSummary;
  return !!s && typeof s.reportDate === "string" && typeof s.irdFunnel === "object" && s.irdFunnel !== null && Array.isArray(s.kpis);
}

const router: IRouter = Router();

router.get("/kpi-summary", async (_req, res) => {
  if (cache && Date.now() - cache.at < CACHE_MS) {
    res.json({ ...cache.data, fetchedAt: new Date(cache.at).toISOString() });
    return;
  }
  const token = process.env.KPI_DASHBOARD_TOKEN;
  if (!token) {
    res.status(503).json({ error: "KPI_DASHBOARD_TOKEN is not set, so the KPI dashboard can't be reached." });
    return;
  }
  const url = process.env.KPI_DASHBOARD_SUMMARY_URL || DEFAULT_URL;
  try {
    const r = await fetch(url, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      redirect: "manual",
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) {
      logger.warn({ status: r.status }, "KPI dashboard request failed");
      res.status(502).json({ error: `KPI dashboard returned ${r.status}.` });
      return;
    }
    const data: unknown = await r.json();
    if (!isSummary(data)) {
      res.status(502).json({ error: "KPI dashboard returned data in an unexpected shape." });
      return;
    }
    cache = { at: Date.now(), data };
    res.json({ ...data, fetchedAt: new Date(cache.at).toISOString() });
  } catch (err) {
    logger.error({ err }, "KPI dashboard request errored");
    res.status(502).json({ error: "Couldn't reach the KPI dashboard." });
  }
});

export default router;
