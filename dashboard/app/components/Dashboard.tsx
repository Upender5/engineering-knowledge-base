"use client";

import { BarChart3, CheckCircle2, Database, Download, FileDown, Layers3, Moon, ShieldCheck, Sparkles, Sun, Target } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import rawData from "../data/core-technologies.json";
import { average, enrichData, escapeCsv, standardDeviation } from "../lib/analytics";
import { RawTechnology, SortKey, Technology } from "../types";
import { CategoryReadinessChart, CorrelationHeatmap, DimensionProfileChart, ParetoChart, RankingChart, ScoreDistributionChart, TradeoffScatterChart } from "./AnalyticsCharts";
import { DataTable } from "./DataTable";
import { Filters } from "./Filters";
import { InsightsPanel } from "./InsightsPanel";
import { KPICard } from "./KPICard";
import { TechnologyDetail } from "./TechnologyDetail";

const allData = enrichData(rawData as RawTechnology[]);

export function Dashboard() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [recordType, setRecordType] = useState("all");
  const [band, setBand] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("total");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [rankingMode, setRankingMode] = useState<"top" | "bottom">("top");
  const [selected, setSelected] = useState<Technology | null>(null);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;
    const stored = window.localStorage.getItem("ekb-theme");
    return stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    window.localStorage.setItem("ekb-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const categories = useMemo(() => [...new Set(allData.map((item) => item.category))].sort(), []);
  const recordTypes = useMemo(() => [...new Set(allData.map((item) => item.record_type))].sort(), []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return allData.filter((item) => {
      const searchable = [item.name, item.category, item.subcategory, item.summary, item.best_for, item.strengths].join(" ").toLowerCase();
      return (!query || searchable.includes(query)) &&
        (category === "all" || item.category === category) &&
        (recordType === "all" || item.record_type === recordType) &&
        (band === "all" || item.band === band);
    });
  }, [search, category, recordType, band]);

  const sorted = useMemo(() => [...filtered].sort((a, b) => {
    const first = a[sortKey];
    const second = b[sortKey];
    const result = typeof first === "number" && typeof second === "number"
      ? first - second
      : String(first).localeCompare(String(second));
    return sortDirection === "asc" ? result : -result;
  }), [filtered, sortKey, sortDirection]);

  const totals = filtered.map((item) => item.total);
  const averageScore = average(totals);
  const medianScore = totals.length ? [...totals].sort((a, b) => a - b)[Math.floor(totals.length / 2)] : 0;
  const scoreDeviation = standardDeviation(totals);
  const topScore = totals.length ? Math.max(...totals) : 0;
  const topNames = filtered.filter((item) => item.total === topScore).map((item) => item.name);
  const filteredCategoryCount = new Set(filtered.map((item) => item.category)).size;
  const exceptionalShare = filtered.length ? Math.round((filtered.filter((item) => item.band === "Exceptional").length / filtered.length) * 100) : 0;

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setRecordType("all");
    setBand("all");
  };

  const handleSort = (key: SortKey) => {
    if (key === sortKey) setSortDirection((current) => current === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDirection(key === "name" || key === "category" || key === "record_type" ? "asc" : "desc");
    }
  };

  const exportCsv = () => {
    const headers = Object.keys(rawData[0] ?? {}).concat(["baseline_total", "readiness_band"]);
    const lines = [headers.join(","), ...filtered.map((row) => headers.map((header) => {
      if (header === "baseline_total") return escapeCsv(row.total);
      if (header === "readiness_band") return escapeCsv(row.band);
      return escapeCsv(String(row[header as keyof Technology] ?? ""));
    }).join(","))];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "engineering-knowledge-base-filtered.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="dashboard-shell">
      <header className="topbar">
        <div className="brand-lockup"><span className="brand-mark"><BarChart3 size={21} /></span><div><strong>Engineering Knowledge Base</strong><span>Technology readiness intelligence</span></div></div>
        <div className="top-actions">
          <button className="secondary-button" onClick={exportCsv}><Download size={16} /> Export CSV</button>
          <button className="secondary-button" onClick={() => window.print()}><FileDown size={16} /> Export PDF</button>
          <button className="icon-button" onClick={() => setDarkMode((current) => !current)} aria-label={darkMode ? "Use light mode" : "Use dark mode"}>{darkMode ? <Sun size={17} /> : <Moon size={17} />}</button>
        </div>
      </header>

      <section className="hero-section">
        <div><span className="eyebrow"><Sparkles size={15} /> Portfolio intelligence · verified 11 Jul 2026</span><h1>See the technology landscape clearly.</h1><p>Understand coverage, readiness, and trade-offs across the core engineering catalog—without mistaking a baseline score for a final recommendation.</p></div>
        <div className="hero-status"><span>Scoring model</span><strong>v1.0.0</strong><small>10 equally weighted dimensions</small></div>
      </section>

      <section className="executive-panel panel">
        <header className="panel-header"><div><h2>Executive summary</h2><p>A two-minute read of the complete source dataset</p></div><ShieldCheck size={20} /></header>
        <div className="executive-grid">
          <div className="summary-story">
            <p><strong>What it covers.</strong> A curated catalog of core languages, frameworks, data platforms, cloud and infrastructure tools, security standards, testing systems, delivery platforms, and architecture patterns.</p>
            <p><strong>What stands out.</strong> The catalog averages <b>88.6/100</b>. Maturity and future outlook are strongest; operability is the clearest shared constraint. High-scale tools often exchange simplicity for control.</p>
            <p><strong>How to use it.</strong> Start with the baseline to create a shortlist, then reweight the model for a real workload, team, budget, compliance profile, and deployment environment.</p>
          </div>
          <dl className="audit-grid">
            <div><dt>Records</dt><dd>71</dd></div><div><dt>Columns</dt><dd>23</dd></div><div><dt>Time period</dt><dd>No date field</dd></div><div><dt>Missing values</dt><dd>0</dd></div><div><dt>Duplicate rows</dt><dd>0</dd></div><div><dt>Duplicate IDs</dt><dd>0</dd></div><div><dt>Outlier rule</dt><dd>|z| ≥ 1.5</dd></div><div><dt>Currency / %</dt><dd>Not present</dd></div>
          </dl>
        </div>
        <div className="analysis-note"><Target size={16} /><p><strong>Analysis coverage:</strong> top/bottom ranking, Pareto, distribution, correlation, relationship analysis, and anomaly detection are active. Trend, moving average, growth, seasonality, and forecasting are intentionally omitted because the dataset has no date dimension.</p></div>
      </section>

      <Filters search={search} onSearch={setSearch} category={category} onCategory={setCategory} recordType={recordType} onRecordType={setRecordType} band={band} onBand={setBand} categories={categories} recordTypes={recordTypes} resultCount={filtered.length} onReset={resetFilters} />

      <section className="kpi-grid" aria-label="Key performance indicators">
        <KPICard label="Technologies" value={String(filtered.length)} context={`${filteredCategoryCount} categories represented`} icon={Database} tone="blue" />
        <KPICard label="Average readiness" value={averageScore ? averageScore.toFixed(1) : "—"} context={`Median ${medianScore || "—"} · σ ${scoreDeviation.toFixed(1)}`} icon={Target} tone="green" />
        <KPICard label="Highest baseline" value={topScore ? String(topScore) : "—"} context={topNames.length ? `${topNames.slice(0, 2).join(", ")}${topNames.length > 2 ? ` +${topNames.length - 2}` : ""}` : "No matching records"} icon={Sparkles} tone="violet" />
        <KPICard label="Exceptional share" value={`${exceptionalShare}%`} context="Baseline score of 90 or higher" icon={CheckCircle2} tone="amber" />
      </section>

      {filtered.length ? <section className="chart-grid">
        <CategoryReadinessChart data={filtered} /><DimensionProfileChart data={filtered} /><ScoreDistributionChart data={filtered} />
        <TradeoffScatterChart data={filtered} onSelect={setSelected} /><RankingChart data={filtered} mode={rankingMode} onMode={setRankingMode} onSelect={setSelected} />
        <ParetoChart data={filtered} /><CorrelationHeatmap data={filtered} />
      </section> : <section className="panel no-results"><Layers3 size={24} /><h2>No matching technologies</h2><p>Broaden the filters or reset the search to restore the analysis.</p><button className="primary-button" onClick={resetFilters}>Reset filters</button></section>}

      {filtered.length ? <InsightsPanel data={filtered} /> : null}
      <DataTable data={sorted} sortKey={sortKey} sortDirection={sortDirection} onSort={handleSort} onSelect={setSelected} />
      <footer className="dashboard-footer"><span>Engineering Knowledge Base · Analytics Dashboard</span><span>Baseline research only · not a universal ranking</span></footer>
      <TechnologyDetail technology={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
