import { coloradoStats, coloradoStatsChecked } from '@/data/colorado-stats';

export default function ColoradoStats() {
  return (
    <section className="border-b border-gray-800 bg-black" aria-labelledby="colorado-stats-heading">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">By the numbers</p>
        <h2 id="colorado-stats-heading" className="mt-2 max-w-2xl font-serif text-3xl font-bold text-white">
          Violence, family separation and accountability in Colorado
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400">
          Each figure links to the public record it comes from and says what it counts. We leave a
          number out rather than publish one we could not confirm at its source.
        </p>
        <dl className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {coloradoStats.map((stat) => (
            <div key={stat.label} className="flex flex-col border-t border-gray-800 pt-5">
              <dd className="order-1 font-serif text-4xl font-bold leading-none text-gold-light sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="order-2 mt-3 font-serif text-lg font-bold leading-snug text-white">{stat.label}</dt>
              <dd className="order-3 mt-1 text-xs font-semibold uppercase tracking-wider text-gray-300">
                {stat.period}
              </dd>
              <dd className="order-4 mt-3 flex-1 text-sm leading-6 text-gray-400">{stat.note}</dd>
              <dd className="order-5 mt-3 text-xs">
                <a
                  href={stat.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-gold hover:underline"
                >
                  Source: {stat.sourceName}
                </a>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-xs text-gray-500">Figures last checked {coloradoStatsChecked}.</p>
      </div>
    </section>
  );
}
