"use client";

import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";
import { SCORE_LABELS, SortKey, Technology } from "../types";

type DataTableProps = {
  data: Technology[];
  sortKey: SortKey;
  sortDirection: "asc" | "desc";
  onSort: (key: SortKey) => void;
  onSelect: (technology: Technology) => void;
};

const columns: { key: SortKey; label: string }[] = [
  { key: "name", label: "Technology" },
  { key: "category", label: "Category" },
  { key: "record_type", label: "Type" },
  { key: "total", label: "Baseline" },
  { key: "maturity", label: SCORE_LABELS.maturity },
  { key: "operability", label: SCORE_LABELS.operability },
  { key: "scalability", label: SCORE_LABELS.scalability },
];

export function DataTable({ data, sortKey, sortDirection, onSort, onSelect }: DataTableProps) {
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(data.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageRows = useMemo(() => data.slice((safePage - 1) * pageSize, safePage * pageSize), [data, safePage]);

  return (
    <section className="panel table-panel">
      <header className="panel-header">
        <div><h2>Technology detail</h2><p>Sortable records; select a row to drill into its decision profile</p></div>
        <span className="table-count">{data.length} records</span>
      </header>
      <div className="table-wrap">
        <table>
          <thead><tr>{columns.map((column) => (
            <th key={column.key} scope="col">
              <button onClick={() => onSort(column.key)}>{column.label}{sortKey === column.key ? sortDirection === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} /> : null}</button>
            </th>
          ))}<th><span className="sr-only">Open source</span></th></tr></thead>
          <tbody>
            {pageRows.map((row) => (
              <tr key={row.id} onClick={() => onSelect(row)}>
                <td><strong>{row.name}</strong><span>{row.subcategory.replaceAll("-", " ")}</span></td>
                <td>{row.category.replaceAll("-", " ")}</td>
                <td><span className="type-badge">{row.record_type}</span></td>
                <td><span className={`score-badge band-${row.band.toLowerCase().replaceAll("-", "")}`}>{row.total}</span></td>
                <td>{row.maturity}/5</td>
                <td>{row.operability}/5</td>
                <td>{row.scalability}/5</td>
                <td><a href={row.official_source} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()} aria-label={`Open official source for ${row.name}`}><ExternalLink size={15} /></a></td>
              </tr>
            ))}
            {!pageRows.length && <tr><td colSpan={8} className="empty-state">No technologies match the current filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <footer className="pagination">
        <span>Page {safePage} of {totalPages}</span>
        <div><button className="icon-button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={safePage === 1} aria-label="Previous page"><ChevronLeft size={16} /></button><button className="icon-button" onClick={() => setPage((value) => Math.min(totalPages, value + 1))} disabled={safePage === totalPages} aria-label="Next page"><ChevronRight size={16} /></button></div>
      </footer>
    </section>
  );
}
