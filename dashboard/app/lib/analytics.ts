import {
  RawTechnology,
  ReadinessBand,
  SCORE_KEYS,
  ScoreKey,
  Technology,
} from "../types";

export const splitList = (value: string) =>
  value
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean);

export const scoreBand = (score: number): ReadinessBand => {
  if (score >= 90) return "Exceptional";
  if (score >= 80) return "Strong";
  if (score >= 70) return "Context-sensitive";
  return "Specialist";
};

export const enrichData = (rows: RawTechnology[]): Technology[] =>
  rows.map((row) => {
    const scores = Object.fromEntries(
      SCORE_KEYS.map((key) => [key, Number(row[key])]),
    ) as Record<ScoreKey, number>;
    const total = Math.round(
      (SCORE_KEYS.reduce((sum, key) => sum + scores[key], 0) / 50) * 100,
    );
    return { ...row, ...scores, total, band: scoreBand(total) };
  });

export const average = (values: number[]) =>
  values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

export const standardDeviation = (values: number[]) => {
  if (!values.length) return 0;
  const mean = average(values);
  return Math.sqrt(average(values.map((value) => (value - mean) ** 2)));
};

export const categorySummary = (rows: Technology[]) => {
  const groups = new Map<string, Technology[]>();
  rows.forEach((row) => groups.set(row.category, [...(groups.get(row.category) ?? []), row]));
  return [...groups.entries()]
    .map(([category, items]) => ({
      category,
      label: category.replaceAll("-", " "),
      count: items.length,
      average: Number(average(items.map((item) => item.total)).toFixed(1)),
    }))
    .sort((a, b) => b.average - a.average);
};

export const recordTypeSummary = (rows: Technology[]) => {
  const counts = new Map<string, number>();
  rows.forEach((row) => counts.set(row.record_type, (counts.get(row.record_type) ?? 0) + 1));
  return [...counts.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export const scoreHistogram = (rows: Technology[]) => {
  const bins = [
    { label: "70–74", min: 70, max: 74 },
    { label: "75–79", min: 75, max: 79 },
    { label: "80–84", min: 80, max: 84 },
    { label: "85–89", min: 85, max: 89 },
    { label: "90–94", min: 90, max: 94 },
    { label: "95–100", min: 95, max: 100 },
  ];
  return bins.map((bin) => ({
    range: bin.label,
    count: rows.filter((row) => row.total >= bin.min && row.total <= bin.max).length,
  }));
};

export const paretoByCategory = (rows: Technology[]) => {
  const byCount = categorySummary(rows).sort((a, b) => b.count - a.count);
  let cumulative = 0;
  return byCount.map((item) => {
    cumulative += item.count;
    return {
      ...item,
      shortLabel: item.label.length > 18 ? `${item.label.slice(0, 16)}…` : item.label,
      cumulative: Number(((cumulative / rows.length) * 100).toFixed(1)),
    };
  });
};

export const dimensionAverages = (rows: Technology[]) =>
  SCORE_KEYS.map((key) => ({
    key,
    average: Number(average(rows.map((row) => row[key])).toFixed(2)),
  }));

const correlation = (x: number[], y: number[]) => {
  if (!x.length || x.length !== y.length) return 0;
  const xMean = average(x);
  const yMean = average(y);
  const numerator = x.reduce((sum, value, index) => sum + (value - xMean) * (y[index] - yMean), 0);
  const denominator = Math.sqrt(
    x.reduce((sum, value) => sum + (value - xMean) ** 2, 0) *
      y.reduce((sum, value) => sum + (value - yMean) ** 2, 0),
  );
  return denominator ? numerator / denominator : 0;
};

export const correlationMatrix = (rows: Technology[]) =>
  SCORE_KEYS.map((rowKey) => ({
    key: rowKey,
    values: SCORE_KEYS.map((columnKey) => ({
      key: columnKey,
      value: correlation(
        rows.map((row) => row[rowKey]),
        rows.map((row) => row[columnKey]),
      ),
    })),
  }));

export const anomalies = (rows: Technology[]) => {
  const totals = rows.map((row) => row.total);
  const mean = average(totals);
  const deviation = standardDeviation(totals);
  return rows
    .map((row) => ({ ...row, zScore: deviation ? (row.total - mean) / deviation : 0 }))
    .filter((row) => Math.abs(row.zScore) >= 1.5)
    .sort((a, b) => Math.abs(b.zScore) - Math.abs(a.zScore));
};

export const escapeCsv = (value: string | number) => {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

