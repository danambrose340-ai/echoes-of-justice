import { ColoradoStat, coloradoStats, coloradoStatsChecked } from '@/data/colorado-stats';

interface Props {
  /** Which figures this band shows, in order. */
  ids: Array<ColoradoStat['id']>;
  /** Short gold label above the band, e.g. "Violence in Colorado". */
  label: string;
}

/** A slim band of one to three sourced Colorado figures, placed between home-page sections. */
export default function ColoradoStats({ ids, label }: Props) {
  const stats = ids
    .map((id) => coloradoStats.find((stat) => stat.id === id))
    .filter((stat): stat is ColoradoStat => Boolean(stat));
  if (stats.length === 0) return null;

  return (
    <section className="border-t border-gray-800 bg-black" aria-label={label}>
      <div className="mx-auto max-w-7xl px-4 py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{label}</p>
        <dl className={`mt-6 grid gap-x-12 gap-y-10 ${stats.length > 1 ? 'md:grid-cols-2' : ''} ${stats.length > 2 ? 'lg:grid-cols-3' : ''}`}>
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col">
              <dd className="order-first mb-3">
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${
                    stat.scope === 'Statewide' ? 'border-gray-600 text-gray-200' : 'border-gold/70 text-gold-light'
                  }`}
                >
                  {stat.scope}
                </span>
              </dd>
              <dd className="order-1 font-serif text-5xl font-bold leading-none text-gold-light sm:text-6xl">
                {stat.value}
              </dd>
              <dt className="order-2 mt-3 font-serif text-xl font-bold leading-snug text-white">{stat.label}</dt>
              <dd className="order-3 mt-1 text-xs font-semibold uppercase tracking-wider text-gray-300">
                {stat.period}
              </dd>
              <dd className="order-4 mt-3 max-w-xl text-sm leading-6 text-gray-400">{stat.note}</dd>
              <dd className="order-5 mt-3 text-xs">
                <a
                  href={stat.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-gold hover:underline"
                >
                  Source: {stat.sourceName}
                </a>
                <span className="text-gray-500"> · checked {coloradoStatsChecked}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
