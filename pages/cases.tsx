import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CasesGrid from '@/components/CasesGrid';
import { siteConfig } from '@/data/site-config';
import { policeShootings, shootingsLastChecked, shootingsSince } from '@/data/police-shootings';

const OUTCOME = { killed: 'Person killed', injured: 'Person injured', 'not confirmed': 'Outcome not confirmed' };
const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

export default function CasesPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Cases</h1>
        <p className="text-gray-400 mb-12">
          Explore cases and stories of violence and injustice. Each case includes verified facts, timelines, and family statements.
        </p>
        <CasesGrid cases={siteConfig.cases} />

        <section id="documented-shootings" className="mt-16" aria-labelledby="documented-shootings-heading">
          <h2 id="documented-shootings-heading" className="font-serif text-2xl font-bold">
            Every police shooting we have documented
          </h2>
          <p className="mt-2 max-w-3xl text-gray-400">
            {policeShootings.length} incidents since {shootingsSince} in which Colorado Springs, Denver or Pueblo
            police officers fired at a person. Each links to the published report it comes from. Last
            checked {shootingsLastChecked}. Full case records are added above as the public record allows.
          </p>
          <ul className="mt-6 divide-y divide-gray-800 rounded-2xl border border-gray-800">
            {policeShootings.map((shooting) => (
              <li
                key={`${shooting.date}-${shooting.location}`}
                className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div>
                  <p className="font-semibold text-white">
                    {formatDate(shooting.date)} · {shooting.city}
                  </p>
                  <p className="text-sm text-gray-400">
                    {shooting.agency} · {shooting.location}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className={shooting.outcome === 'killed' ? 'font-semibold text-red-400' : 'text-gray-300'}>
                    {OUTCOME[shooting.outcome]}
                  </span>
                  <a
                    href={shooting.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-red-400 hover:underline"
                  >
                    Source
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}