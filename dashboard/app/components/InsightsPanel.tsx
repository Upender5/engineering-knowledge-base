import { AlertTriangle, CheckCircle2, Lightbulb } from "lucide-react";
import { anomalies, dimensionAverages } from "../lib/analytics";
import { SCORE_LABELS, Technology } from "../types";

export function InsightsPanel({ data }: { data: Technology[] }) {
  const profile = dimensionAverages(data).sort((a, b) => a.average - b.average);
  const weak = profile[0];
  const strong = profile.at(-1);
  const flagged = anomalies(data);
  const lowOps = data.filter((item) => item.operability <= 2).length;
  return (
    <section className="insight-grid">
      <article className="panel narrative-panel">
        <header className="panel-header"><div><h2>Insights</h2><p>What the filtered portfolio is telling us</p></div><Lightbulb size={19} /></header>
        <ul className="narrative-list">
          <li><CheckCircle2 size={17} /><div><strong>Strongest shared capability</strong><p>{strong ? SCORE_LABELS[strong.key] : "N/A"} averages {strong?.average.toFixed(2) ?? "0"}/5 across the current selection.</p></div></li>
          <li><AlertTriangle size={17} /><div><strong>Primary trade-off</strong><p>{weak ? SCORE_LABELS[weak.key] : "N/A"} is lowest at {weak?.average.toFixed(2) ?? "0"}/5; {lowOps} records have operability scores of 2 or lower.</p></div></li>
          <li><AlertTriangle size={17} /><div><strong>Anomaly review</strong><p>{flagged.length} technologies sit at least 1.5 standard deviations from the filtered mean and deserve context before comparison.</p></div></li>
        </ul>
      </article>
      <article className="panel narrative-panel recommendation-panel">
        <header className="panel-header"><div><h2>Recommendations</h2><p>How to turn this baseline into decisions</p></div><CheckCircle2 size={19} /></header>
        <ol className="recommendation-list">
          <li><span>01</span><p>Apply hard constraints first: workload, compliance, team skill, latency, budget, and deployment environment.</p></li>
          <li><span>02</span><p>Reweight the ten dimensions for the project scenario instead of treating baseline rank as the answer.</p></li>
          <li><span>03</span><p>Require claim-level evidence and an operating plan for selections with low operability, cost, or portability scores.</p></li>
        </ol>
      </article>
    </section>
  );
}

