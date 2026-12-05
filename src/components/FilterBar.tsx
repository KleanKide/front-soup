import type { Tone } from '../lib/status';

type Option = { tone: Tone; label: string };

type Props = {
  query: string;
  onQuery: (q: string) => void;
  tone: Tone | 'all';
  onTone: (t: Tone | 'all') => void;
  options: Option[];
  shown: number;
  total: number;
};

export default function FilterBar({ query, onQuery, tone, onTone, options, shown, total }: Props) {
  return (
    <div className="filters">
      <div className="search">
        <svg className="search-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <label className="sr-only" htmlFor="project-search">Search projects</label>
        <input
          id="project-search"
          type="search"
          placeholder="Search projects"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="chips" role="group" aria-label="Filter by status">
        <button
          type="button"
          className="chip"
          aria-pressed={tone === 'all'}
          onClick={() => onTone('all')}
        >
          All
        </button>
        {options.map((o) => (
          <button
            key={o.tone}
            type="button"
            className="chip"
            aria-pressed={tone === o.tone}
            onClick={() => onTone(o.tone)}
          >
            {o.label}
          </button>
        ))}
      </div>

      <p className="count" aria-live="polite">
        {shown === total ? `${total} projects` : `${shown} of ${total} projects`}
      </p>
    </div>
  );
}
