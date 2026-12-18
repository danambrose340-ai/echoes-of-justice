import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CasesGrid from '@/components/CasesGrid';
import IncidentLog, { IncidentRow } from '@/components/IncidentLog';
import { siteConfig } from '@/data/site-config';
import { policeShootings, recordSince, shootingsLastChecked } from '@/data/police-shootings';
import {
  communityViolence,
  communityViolenceLastChecked,
  communityViolenceSince,
} from '@/data/community-violence';

const OUTCOME = {
  killed: 'Person killed',
  injured: 'Person injured',
  'not hit': 'No one hit',
  'not confirmed': 'Outcome not confirmed',
};

const place = (city: string, area: string, location: string) => (city === area ? location : `${location}, ${city}`);

const shootingRows: IncidentRow[] = policeShootings.map((s) => ({
  key: `${s.date}-${s.area}-${s.location}`,
  date: s.date,
  area: s.area,
  place: place(s.city, s.area, s.location),
  detail: s.agency,
  names: s.person,
  summary: s.summary,
  tag: OUTCOME[s.outcome],
  tagStrong: s.outcome === 'killed',
  note: s.review,
  sourceUrl: s.sourceUrl,
  sourceName: s.sourceName,
}));

const violenceRows: IncidentRow[] = communityViolence.map((c) => ({
  key: `${c.date}-${c.area}-${c.location}`,
  date: c.date,
  area: c.area,
  place: place(c.city, c.area, c.location),
  detail: c.type,
  names: c.victims?.join(' · '),
  summary: c.summary,
  tag: c.status,
  tagStrong: c.status.startsWith('Unsolved'),
  note: c.tipLine ? `Tips: ${c.tipLine}` : undefined,
  sourceUrl: c.sourceUrl,
  sourceName: c.sourceName,
}));

export default function CasesPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="mb-8 font-serif text-4xl font-bold sm:text-5xl">Cases</h1>
        <p className="mb-6 max-w-3xl text-gray-400">
          Cases from the Denver, Colorado Springs and Pueblo areas. Full case records come first, with verified
          facts, timelines and sources. Below them are two running records: every police shooting we have
          documented, and community violence cases.
        </p>
        <nav aria-label="On this page" className="mb-10 flex flex-wrap gap-2">
          <a href="#case-records" className="btn rounded-full border border-gray-700 px-4 py-2 text-sm font-semibold">
            Case records ({siteConfig.cases.length})
          </a>
          <a href="#documented-shootings" className="btn rounded-full border border-gray-700 px-4 py-2 text-sm font-semibold">
            Police shootings ({shootingRows.length})
          </a>
          <a href="#community-violence" className="btn rounded-full border border-gray-700 px-4 py-2 text-sm font-semibold">
            Community violence ({violenceRows.length})
          </a>
        </nav>

        <section id="case-records" aria-label="Case records">
          <CasesGrid cases={siteConfig.cases} />
        </section>

        <section id="documented-shootings" className="mt-16 scroll-mt-24" aria-labelledby="documented-shootings-heading">
          <h2 id="documented-shootings-heading" className="font-serif text-2xl font-bold">
            Every police shooting we have documented
          </h2>
          <p className="mt-2 max-w-3xl text-gray-400">
            {shootingRows.length} incidents since {recordSince} in which a law-enforcement officer fired at a
            person in the Denver, Colorado Springs or Pueblo areas. Each links to the published report it comes
            from. Accounts of what happened are the agencies&rsquo; own, as reported, and have not been tested in
            court unless the entry says so. A person is named only when they died and the source names them.
            Last checked {shootingsLastChecked}.
          </p>
          <p className="mt-2 max-w-3xl text-sm text-gray-500">
            Colorado Springs matches the Gazette&rsquo;s published tallies. Denver is missing one 2025 shooting
            that Denver&rsquo;s Office of the Independent Monitor counted but that we could not link to a published
            report, and Pueblo has no published tally, so the real numbers there may be higher.
          </p>
          <IncidentLog rows={shootingRows} label="police shootings" />
        </section>

        <section id="community-violence" className="mt-16 scroll-mt-24" aria-labelledby="community-violence-heading">
          <h2 id="community-violence-heading" className="font-serif text-2xl font-bold">
            Community violence
          </h2>
          <p className="mt-2 max-w-3xl text-gray-400">
            {violenceRows.length} killings and other serious violence between members of the public in the Denver,
            Colorado Springs and Pueblo areas since {communityViolenceSince}. This is not a complete count of
            homicides. It lists cases with a published police, coroner or news report. Victims are named when the
            source names them. People who were arrested or charged are not named, because an arrest is not a
            conviction. Some Denver entries rest on the Denver Medical Examiner&rsquo;s ruling alone; those say
            only that the death was ruled a homicide. Last checked {communityViolenceLastChecked}.
          </p>
          <p className="mt-2 max-w-3xl text-sm text-gray-500">
            If you know something about an unsolved case, call the number on the entry or the investigating
            agency, not this website. If a name or detail here is wrong, or you are family and want an entry
            changed or removed, use the Contact page.
          </p>
          <IncidentLog rows={violenceRows} label="community violence cases" />
        </section>
      </main>
      <Footer />
    </div>
  );
}
