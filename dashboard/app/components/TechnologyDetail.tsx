"use client";

import { ExternalLink, X } from "lucide-react";
import { splitList } from "../lib/analytics";
import { SCORE_KEYS, SCORE_LABELS, Technology } from "../types";

export function TechnologyDetail({ technology, onClose }: { technology: Technology | null; onClose: () => void }) {
  if (!technology) return null;
  return (
    <div className="drawer-backdrop" role="presentation" onMouseDown={onClose}>
      <aside className="detail-drawer" role="dialog" aria-modal="true" aria-labelledby="detail-title" onMouseDown={(event) => event.stopPropagation()}>
        <header>
          <div><span>{technology.category.replaceAll("-", " ")}</span><h2 id="detail-title">{technology.name}</h2><p>{technology.summary}</p></div>
          <button className="icon-button" onClick={onClose} aria-label="Close detail"><X size={18} /></button>
        </header>
        <div className="detail-score"><strong>{technology.total}</strong><div><span>Baseline readiness</span><b>{technology.band}</b></div></div>
        <section><h3>Best fit</h3><ul>{splitList(technology.best_for).map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section><h3>Reconsider when</h3><ul>{splitList(technology.avoid_when).map((item) => <li key={item}>{item}</li>)}</ul></section>
        <section><h3>Score profile</h3><div className="score-profile">{SCORE_KEYS.map((key) => <div key={key}><span>{SCORE_LABELS[key]}</span><div><i style={{ width: `${technology[key] * 20}%` }} /></div><b>{technology[key]}</b></div>)}</div></section>
        <section><h3>Alternatives</h3><p>{splitList(technology.alternatives).join(" · ")}</p></section>
        <a className="source-link" href={technology.official_source} target="_blank" rel="noreferrer">Open official source <ExternalLink size={15} /></a>
      </aside>
    </div>
  );
}

