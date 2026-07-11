"use client";

import { CSSProperties } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  LabelList,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import {
  categorySummary,
  correlationMatrix,
  dimensionAverages,
  paretoByCategory,
  scoreHistogram,
} from "../lib/analytics";
import { SCORE_KEYS, SCORE_LABELS, Technology } from "../types";
import { ChartCard } from "./ChartCard";

type TooltipEntry = {
  name?: string;
  value?: number | string;
  color?: string;
  payload?: Record<string, unknown>;
};

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: TooltipEntry[]; label?: string }) {
  if (!active || !payload?.length) return null;
  const row = payload[0]?.payload;
  return (
    <div className="chart-tooltip">
      <strong>{String(row?.name ?? row?.label ?? label ?? "Selection")}</strong>
      {payload.map((entry) => (
        <span key={`${entry.name}-${entry.value}`}>{entry.name}: <b>{entry.value}</b></span>
      ))}
    </div>
  );
}

export function CategoryReadinessChart({ data }: { data: Technology[] }) {
  const summary = categorySummary(data).sort((a, b) => a.average - b.average);
  return (
    <ChartCard
      title="Readiness by technology family"
      subtitle="Average baseline score, grouped by category"
      insight="Category averages show where the catalog is broadly mature and where selections demand more context. Cloud, CI/CD, and architecture choices carry the most operational trade-offs."
      recommendation="Use category averages as a navigation signal, then compare individual options against workload-specific constraints."
      className="chart-wide"
    >
      <ResponsiveContainer width="100%" height={390}>
        <BarChart data={summary} layout="vertical" margin={{ top: 6, right: 42, bottom: 0, left: 12 }}>
          <CartesianGrid stroke="var(--chart-grid)" horizontal={false} />
          <XAxis type="number" domain={[70, 100]} tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis dataKey="label" type="category" width={148} tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--chart-hover)" }} />
          <ReferenceLine x={90} stroke="var(--chart-reference)" strokeDasharray="4 4" />
          <Bar dataKey="average" name="Average score" fill="var(--chart-1)" radius={[0, 5, 5, 0]}>
            <LabelList dataKey="average" position="right" fill="var(--text)" fontSize={11} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function DimensionProfileChart({ data }: { data: Technology[] }) {
  const profile = dimensionAverages(data)
    .map((item) => ({ ...item, name: SCORE_LABELS[item.key] }))
    .sort((a, b) => a.average - b.average);
  const weakest = profile[0];
  return (
    <ChartCard
      title="Portfolio capability profile"
      subtitle="Average score for each decision dimension"
      insight={`${weakest?.name ?? "Operability"} is the lowest portfolio-wide dimension. Mature technology does not automatically mean simple operations.`}
      recommendation="Make operability, cost, and portability explicit discovery questions before recommending high-scale platforms."
    >
      <ResponsiveContainer width="100%" height={330}>
        <BarChart data={profile} layout="vertical" margin={{ top: 4, right: 34, bottom: 0, left: 8 }}>
          <CartesianGrid stroke="var(--chart-grid)" horizontal={false} />
          <XAxis type="number" domain={[0, 5]} tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis dataKey="name" type="category" width={132} tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--chart-hover)" }} />
          <Bar dataKey="average" name="Average" fill="var(--chart-2)" radius={[0, 5, 5, 0]}>
            <LabelList dataKey="average" position="right" fill="var(--text)" fontSize={11} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function ScoreDistributionChart({ data }: { data: Technology[] }) {
  const histogram = scoreHistogram(data);
  return (
    <ChartCard
      title="Readiness score distribution"
      subtitle="Number of technologies in each score band"
      insight="Scores cluster in the 80s and low 90s, confirming that this is a curated core catalog rather than a random technology inventory."
      recommendation="Do not interpret the narrow range as equivalence; use dimension-level trade-offs and category context for shortlisting."
    >
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={histogram} margin={{ top: 14, right: 12, bottom: 4, left: -18 }}>
          <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
          <XAxis dataKey="range" tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis allowDecimals={false} tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--chart-hover)" }} />
          <Bar dataKey="count" name="Technologies" fill="var(--chart-3)" radius={[5, 5, 0, 0]}>
            <LabelList dataKey="count" position="top" fill="var(--text)" fontSize={11} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function TradeoffScatterChart({ data, onSelect }: { data: Technology[]; onSelect: (technology: Technology) => void }) {
  const points = data.map((item) => ({
    ...item,
    x: item.operability,
    y: item.scalability,
    z: item.total,
  }));
  return (
    <ChartCard
      title="Scale versus operating effort"
      subtitle="Operability and scalability scores; point size reflects total readiness"
      insight="Several high-scale options sit left of the portfolio on operability. Their value depends on whether the organization can support the operational load."
      recommendation="Prefer the upper-right quadrant unless a lower-operability option provides a workload-specific advantage worth funding."
    >
      <ResponsiveContainer width="100%" height={300}>
        <ScatterChart margin={{ top: 14, right: 16, bottom: 12, left: -10 }}>
          <CartesianGrid stroke="var(--chart-grid)" />
          <XAxis type="number" dataKey="x" name="Operability" domain={[1, 5]} tickCount={5} tick={{ fill: "var(--muted-text)", fontSize: 11 }} label={{ value: "Operability", position: "insideBottom", offset: -8, fill: "var(--muted-text)", fontSize: 11 }} />
          <YAxis type="number" dataKey="y" name="Scalability" domain={[1, 5]} tickCount={5} tick={{ fill: "var(--muted-text)", fontSize: 11 }} label={{ value: "Scalability", angle: -90, position: "insideLeft", fill: "var(--muted-text)", fontSize: 11 }} />
          <ZAxis type="number" dataKey="z" range={[45, 190]} name="Readiness" />
          <ReferenceLine x={4} stroke="var(--chart-reference)" strokeDasharray="4 4" />
          <ReferenceLine y={4} stroke="var(--chart-reference)" strokeDasharray="4 4" />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: "var(--chart-reference)", strokeDasharray: "3 3" }} />
          <Scatter name="Technologies" data={points} fill="var(--chart-4)" onClick={(point) => onSelect(point as Technology)} />
        </ScatterChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function ParetoChart({ data }: { data: Technology[] }) {
  const pareto = paretoByCategory(data);
  const eightyIndex = pareto.findIndex((item) => item.cumulative >= 80);
  const concentration = eightyIndex >= 0 ? eightyIndex + 1 : pareto.length;
  return (
    <ChartCard
      title="Coverage concentration"
      subtitle="Category volume with cumulative catalog coverage"
      insight={`${concentration} of ${pareto.length} categories account for roughly 80% of the filtered records. The catalog is broad, but languages, frameworks, and data layers carry the most depth.`}
      recommendation="Prioritize claim-level evidence reviews in the highest-volume categories before expanding long-tail coverage."
      className="chart-wide"
    >
      <ResponsiveContainer width="100%" height={330}>
        <ComposedChart data={pareto} margin={{ top: 12, right: 18, bottom: 68, left: -10 }}>
          <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
          <XAxis dataKey="shortLabel" angle={-38} textAnchor="end" interval={0} height={82} tick={{ fill: "var(--muted-text)", fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis yAxisId="count" allowDecimals={false} tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis yAxisId="percent" orientation="right" domain={[0, 100]} tickFormatter={(value) => `${value}%`} tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<ChartTooltip />} />
          <ReferenceLine yAxisId="percent" y={80} stroke="var(--chart-reference)" strokeDasharray="5 4" />
          <Bar yAxisId="count" dataKey="count" name="Records" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
          <Line yAxisId="percent" type="monotone" dataKey="cumulative" name="Cumulative %" stroke="var(--chart-5)" strokeWidth={2} dot={{ r: 3, fill: "var(--surface)", strokeWidth: 2 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function RankingChart({ data, mode, onMode, onSelect }: { data: Technology[]; mode: "top" | "bottom"; onMode: (mode: "top" | "bottom") => void; onSelect: (technology: Technology) => void }) {
  const ranked = [...data]
    .sort((a, b) => mode === "top" ? b.total - a.total || a.name.localeCompare(b.name) : a.total - b.total || a.name.localeCompare(b.name))
    .slice(0, 8)
    .reverse();
  return (
    <ChartCard
      title="Technology ranking"
      subtitle={`${mode === "top" ? "Highest" : "Lowest"} baseline scores in the current selection`}
      insight={mode === "top" ? "Top scores favor mature, portable technologies with broad ecosystems." : "Lower scores are driven mainly by operational burden, cost, or lock-in—not lack of technical capability."}
      recommendation={mode === "top" ? "Treat leaders as default shortlists, then validate workload fit." : "Require an explicit advantage and operating plan before selecting a lower-baseline option."}
      action={<div className="segmented"><button className={mode === "top" ? "active" : ""} onClick={() => onMode("top")}>Top</button><button className={mode === "bottom" ? "active" : ""} onClick={() => onMode("bottom")}>Bottom</button></div>}
    >
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={ranked} layout="vertical" margin={{ top: 4, right: 34, bottom: 0, left: 14 }}>
          <CartesianGrid stroke="var(--chart-grid)" horizontal={false} />
          <XAxis type="number" domain={[70, 100]} tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" width={112} tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--chart-hover)" }} />
          <Bar dataKey="total" name="Score" fill={mode === "top" ? "var(--chart-2)" : "var(--chart-6)"} radius={[0, 5, 5, 0]} onClick={(point) => onSelect(point as Technology)}>
            <LabelList dataKey="total" position="right" fill="var(--text)" fontSize={11} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function CorrelationHeatmap({ data }: { data: Technology[] }) {
  const matrix = correlationMatrix(data);
  const strongest = matrix
    .flatMap((row, rowIndex) => row.values.map((cell, columnIndex) => ({ row: row.key, column: cell.key, value: cell.value, rowIndex, columnIndex })))
    .filter((cell) => cell.rowIndex < cell.columnIndex)
    .sort((a, b) => Math.abs(b.value) - Math.abs(a.value))[0];
  const relation = strongest ? `${SCORE_LABELS[strongest.row]} and ${SCORE_LABELS[strongest.column]} (${strongest.value.toFixed(2)})` : "No stable pair";
  return (
    <ChartCard
      title="Score relationship matrix"
      subtitle="Pearson correlation across the ten scoring dimensions"
      insight={`The strongest observed relationship is ${relation}. Correlation describes this curated sample and does not prove causation.`}
      recommendation="Use the matrix to spot coupled decision criteria, then test those relationships with larger evidence-backed datasets."
      className="chart-wide"
    >
      <div className="heatmap" role="img" aria-label="Correlation matrix for technology scoring dimensions">
        <div className="heat-corner" />
        {SCORE_KEYS.map((key) => <div className="heat-column-label" key={key}>{SCORE_LABELS[key]}</div>)}
        {matrix.map((row) => (
          <div className="heat-row" key={row.key}>
            <div className="heat-row-label">{SCORE_LABELS[row.key]}</div>
            {row.values.map((cell) => {
              const opacity = Math.max(0.08, Math.abs(cell.value));
              const style = { "--heat-opacity": opacity, "--heat-color": cell.value >= 0 ? "var(--chart-1-rgb)" : "var(--chart-6-rgb)" } as CSSProperties;
              return <div className="heat-cell" key={cell.key} style={style} data-value={cell.value.toFixed(2)} aria-label={`${SCORE_LABELS[row.key]} and ${SCORE_LABELS[cell.key]} correlation ${cell.value.toFixed(2)}`}><span>{cell.value.toFixed(2)}</span></div>;
            })}
          </div>
        ))}
      </div>
    </ChartCard>
  );
}

