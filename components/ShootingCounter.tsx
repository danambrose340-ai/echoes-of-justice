import Link from 'next/link';
import {
  counterSinceIso,
  policeShootings,
  shootingsIncompleteCities,
  shootingsLastChecked,
  shootingsSince,
  tollFigures,
  tollLastChecked,
} from '@/data/police-shootings';

function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

export default function ShootingCounter() {
  const counted = policeShootings.filter((s) => s.date >= counterSinceIso);
  const total = counted.length;
  const byCity = new Map<string, number>();
  counted.forEach((s) => byCity.set(s.area, (byCity.get(s.area) || 0) + 1));
  const cities = Array.from(byCity.entries()).sort((a, b) => b[1] - a[1]);

  return (
    <section className="border-y border-gray-800 bg-black" aria-labelledby="counter-heading">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center md:flex-row md:justify-center md:gap-10 md:text-left">
        <p
          className="counter-flash font-serif text-7xl font-bold leading-none tabular-nums sm:text-8xl"
          aria-hidden="true"
        >
          {total}
        </p>
        <div className="max-w-xl">
          <h2 id="counter-heading" className="font-serif text-2xl font-bold leading-snug text-white">
            <span className="sr-only">{total} </span>
            Documented police shootings in the {joinNames(cities.map(([city]) => city))} areas since {shootingsSince}
          </h2>
          {cities.length > 1 && (
            <p className="mt-2 text-sm uppercase tracking-wider text-gray-300">
              {cities.map(([city, count]) => `${city} ${count}`).join(' · ')}
            </p>
          )}
          <p className="mt-2 leading-7 text-gray-400">
            Each one is an incident in which a law-enforcement officer fired at a person. The count
            comes from published reporting and official records, and was last checked{' '}
            {shootingsLastChecked}.
            {shootingsIncompleteCities.length > 0 && (
              <>
                {' '}
                We are still verifying {joinNames(shootingsIncompleteCities)}, so the real number is likely
                higher.
              </>
            )}
          </p>
          <Link href="/cases#documented-shootings" className="mt-3 inline-block text-sm font-semibold text-red-400 hover:underline">
            See the reporting behind the count →
          </Link>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <h2 id="toll-heading" className="text-center font-serif text-2xl font-bold text-white">
            The toll statewide, on both sides of the badge
          </h2>
          <p className="mx-auto mt-2 max-w-3xl text-center text-sm leading-6 text-gray-400">
            <span className="font-semibold text-red-400">Red</span> counts people harmed by police.{' '}
            <span className="font-semibold text-blue-400">Blue</span> counts police officers harmed on duty.
            Only officer deaths are recorded back 100 years. The other figures start where public
            records start, and each card says which years it covers.
          </p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-labelledby="toll-heading">
            {tollFigures.map((figure) => {
              const red = figure.tone === 'red';
              return (
                <li
                  key={figure.label}
                  className={`flex flex-col rounded-2xl border bg-black p-6 text-center ${
                    red ? 'border-red-900/60' : 'border-blue-900/60'
                  }`}
                >
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                      red ? 'text-red-400' : 'text-blue-400'
                    }`}
                  >
                    {red ? 'Caused by police' : 'Suffered by police'}
                  </p>
                  <p
                    className={`${
                      red ? 'counter-flash' : 'counter-flash-blue'
                    } mt-3 font-serif text-5xl font-bold leading-none tabular-nums`}
                  >
                    {figure.value}
                  </p>
                  <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-white">{figure.label}</h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-gray-300">
                    Statewide · {figure.period}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-gray-400">{figure.note}</p>
                  <a
                    href={figure.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-4 text-xs font-semibold hover:underline ${
                      red ? 'text-red-400' : 'text-blue-400'
                    }`}
                  >
                    Source: {figure.sourceName}
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-center text-xs text-gray-500">Figures last checked {tollLastChecked}.</p>
        </div>
      </div>
    </section>
  );
}
