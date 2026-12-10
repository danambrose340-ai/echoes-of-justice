import { useMemo, useState } from 'react';

// One row in a sourced incident list. Used for the police-shooting record and
// the community-violence record on the Cases page.
export interface IncidentRow {
  key: string;
  date: string; // ISO date
  area: string; // Denver, Colorado Springs or Pueblo
  place: string;
  detail: string;
  names?: string;
  summary?: string;
  tag: string;
  tagStrong?: boolean;
  note?: string;
  sourceUrl: string;
  sourceName?: string;
}

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

const pill = (active: boolean) =>
  `btn rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
    active ? 'border-gold bg-forest text-white' : 'border-gray-700 text-gray-300'
  }`;

export default function IncidentLog({ rows, label }: { rows: IncidentRow[]; label: string }) {
  const [area, setArea] = useState('All');
  const [year, setYear] = useState('All');

  const areas = useMemo(() => ['All', ...Array.from(new Set(rows.map((r) => r.area))).sort()], [rows]);
  const years = useMemo(
    () => ['All', ...Array.from(new Set(rows.map((r) => r.date.slice(0, 4)))).sort().reverse()],
    [rows],
  );
  const shown = rows.filter(
    (r) => (area === 'All' || r.area === area) && (year === 'All' || r.date.startsWith(year)),
  );

  return (
    <div>
      <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label={`Filter ${label} by area`}>
        {areas.map((a) => (
          <button key={a} type="button" aria-pressed={area === a} className={pill(area === a)} onClick={() => setArea(a)}>
            {a === 'All' ? 'All areas' : a}
          </button>
        ))}
        <span className="mx-1 hidden h-5 w-px bg-gray-700 sm:block" aria-hidden="true" />
        {years.map((y) => (
          <button key={y} type="button" aria-pressed={year === y} className={pill(year === y)} onClick={() => setYear(y)}>
            {y === 'All' ? 'All years' : y}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-gray-400" aria-live="polite">
        Showing {shown.length} of {rows.length}.
      </p>
      {shown.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-gray-800 p-6 text-gray-400">Nothing documented for that selection yet.</p>
      ) : (
        <ul className="mt-4 divide-y divide-gray-800 rounded-2xl border border-gray-800">
          {shown.map((r) => (
            <li key={r.key} className="p-4 sm:p-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <p className="font-semibold text-white">
                    {formatDate(r.date)} · {r.area}
                  </p>
                  {r.names && <p className="mt-1 font-serif text-lg font-semibold text-gold">{r.names}</p>}
                  <p className="text-sm text-gray-400">
                    {r.detail} · {r.place}
                  </p>
                </div>
                <span
                  className={`shrink-0 text-sm ${r.tagStrong ? 'font-semibold text-gold' : 'text-gray-300'}`}
                >
                  {r.tag}
                </span>
              </div>
              {r.summary && <p className="mt-2 max-w-4xl text-sm leading-6 text-gray-300">{r.summary}</p>}
              <p className="mt-2 text-sm text-gray-400">
                {r.note && <span>{r.note} · </span>}
                <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold hover:underline">
                  Source{r.sourceName ? `: ${r.sourceName}` : ''}
                </a>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
