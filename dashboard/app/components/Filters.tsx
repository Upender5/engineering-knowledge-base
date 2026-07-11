import { Filter, RotateCcw, Search } from "lucide-react";

type FiltersProps = {
  search: string;
  onSearch: (value: string) => void;
  category: string;
  onCategory: (value: string) => void;
  recordType: string;
  onRecordType: (value: string) => void;
  band: string;
  onBand: (value: string) => void;
  categories: string[];
  recordTypes: string[];
  resultCount: number;
  onReset: () => void;
};

export function Filters(props: FiltersProps) {
  return (
    <section className="filters-panel" aria-label="Dashboard filters">
      <div className="filters-title"><Filter size={17} /><span>Explore the catalog</span><b>{props.resultCount} results</b></div>
      <label className="search-field">
        <Search size={16} aria-hidden="true" />
        <span className="sr-only">Search technologies</span>
        <input value={props.search} onChange={(event) => props.onSearch(event.target.value)} placeholder="Search technology, category, or use case" />
      </label>
      <label>
        <span>Category</span>
        <select value={props.category} onChange={(event) => props.onCategory(event.target.value)}>
          <option value="all">All categories</option>
          {props.categories.map((item) => <option key={item} value={item}>{item.replaceAll("-", " ")}</option>)}
        </select>
      </label>
      <label>
        <span>Record type</span>
        <select value={props.recordType} onChange={(event) => props.onRecordType(event.target.value)}>
          <option value="all">All types</option>
          {props.recordTypes.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <label>
        <span>Readiness</span>
        <select value={props.band} onChange={(event) => props.onBand(event.target.value)}>
          <option value="all">All bands</option>
          <option value="Exceptional">Exceptional</option>
          <option value="Strong">Strong</option>
          <option value="Context-sensitive">Context-sensitive</option>
          <option value="Specialist">Specialist</option>
        </select>
      </label>
      <button className="icon-button" type="button" onClick={props.onReset} aria-label="Reset all filters"><RotateCcw size={17} /></button>
    </section>
  );
}

