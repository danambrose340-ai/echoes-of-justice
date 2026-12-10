import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EditorialBadge from '@/components/EditorialBadge';
import Head from 'next/head';
import Link from 'next/link';
import { Playfair_Display } from 'next/font/google';

const display = Playfair_Display({ weight: '900', subsets: ['latin'], display: 'swap' });

const editorialTypes = [
  { type: 'verified' as const, label: 'Verified Facts', note: 'Confirmed through primary documents, court records, or multiple independent sources.' },
  { type: 'allegation' as const, label: 'Allegations', note: 'Claimed by a source but not yet independently confirmed. Presented with attribution.' },
  { type: 'family-statement' as const, label: 'Family Statements', note: 'Provided directly by family members or their counsel. Shared with consent.' },
  { type: 'unconfirmed' as const, label: 'Unconfirmed', note: 'Reported or circulating claims awaiting verification. Never labeled as fact.' },
];

const standFor = [
  { title: 'Accountability', body: "We believe no one should be above accountability when someone's life or safety is at stake." },
  { title: 'Transparency', body: 'Families deserve honesty, access to answers, and a process they can trust.' },
  { title: 'Justice', body: 'Every victim deserves to have their story heard and their humanity respected.' },
  { title: 'Prevention', body: 'We support better training, de-escalation, and approaches that prioritize preserving human life.' },
  { title: 'Compassion', body: 'Behind every tragedy is a family whose world has been changed forever.' },
  { title: 'Community', body: 'Real change begins when people come together and refuse to accept violence as normal.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Head>
        <title>About Us | Their Names Carry On</title>
        <meta
          name="description"
          content="Their Names Carry On supports victims and families affected by community violence, police brutality, and other violent crimes, and works for accountability, transparency, and change."
        />
      </Head>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-16">
        <header className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">About Us</p>
          <h1 className={`${display.className} mt-3 text-5xl uppercase leading-[0.95] tracking-tight sm:text-6xl`}>
            Their Names Carry On
          </h1>
          <p className="mt-6 font-serif text-xl leading-relaxed text-gold-light">
            Their Stories Matter. Their Voices Deserve to Be Heard. Their Names Will Never Be Forgotten.
          </p>
        </header>

        <section className="space-y-5 text-lg leading-relaxed text-gray-300">
          <p className="text-xl text-white">
            We were brought together by tragedy, united by heartbreak, and motivated by the belief that
            our communities deserve better.
          </p>
          <p>
            Their Names Carry On was born out of pain, loss, and the realization that too many families
            are being left to pick up the pieces after violence has forever changed their lives.
          </p>
          <p>
            For far too long, we have watched friends, families, and members of our community suffer at
            the hands of violence. We have seen people we care about severely injured by police,
            including{' '}
            <Link href="/cases/michael-foster" className="text-white underline decoration-gold/60 underline-offset-4 hover:text-gold-light">Michael Foster</Link>{' '}
            on February 2, 2026. Then, on April 4, 2026,{' '}
            <Link href="/cases/benjamin-greenfield" className="text-white underline decoration-gold/60 underline-offset-4 hover:text-gold-light">Benjamin Greenfield</Link>{' '}
            was killed by police.
          </p>
          <p>
            These were not just headlines. These were real people. Friends. Loved ones. Human beings
            with families, dreams, futures, and people who loved them. Their lives mattered, and the
            pain left behind does not simply disappear when the news cameras leave.
          </p>
          <p>
            At some point, we realized we had seen enough. Enough violence. Enough families suffering in
            silence. Enough unanswered questions. Enough people feeling powerless while their loved
            ones&rsquo; stories go unheard.
          </p>
          <p className="font-serif text-2xl font-bold text-white">We decided it was time to stand up.</p>
          <p>
            Their Names Carry On was created to be more than an organization. We want to be a voice for
            those who feel they have been silenced, a source of support for families navigating
            unimaginable loss, and a force for positive change in communities affected by violence.
          </p>
        </section>

        <section className="mt-16" aria-labelledby="our-mission">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Our Mission</p>
          <h2 id="our-mission" className="sr-only">Our Mission</h2>
          <div className="mt-4 space-y-5 text-lg leading-relaxed text-gray-300">
            <p>
              Our mission is to support victims and families affected by community violence, police
              brutality, and other violent crimes. We are committed to promoting accountability,
              transparency, awareness, and meaningful change.
            </p>
            <p className="border-l-2 border-gold pl-5 font-serif text-xl text-white">
              We believe families deserve answers. Victims deserve dignity. Communities deserve
              protection. And every person deserves to be treated with humanity, regardless of their
              circumstances.
            </p>
            <p>
              Through advocacy, community outreach, family support, public awareness, and partnerships,
              we strive to help families find their voices, connect them with resources, and remind
              them that they do not have to face their struggles alone.
            </p>
          </div>
        </section>

        <section className="mt-16" aria-labelledby="stand-for">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">What We Stand For</p>
          <h2 id="stand-for" className="sr-only">What We Stand For</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {standFor.map((item) => (
              <div key={item.title} className="border-t border-gray-800 pt-4">
                <dt className="font-serif text-xl font-bold text-gold-light">{item.title}</dt>
                <dd className="mt-2 leading-relaxed text-gray-300">{item.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16" aria-labelledby="our-promise">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Our Promise</p>
          <h2 id="our-promise" className="sr-only">Our Promise</h2>
          <div className="mt-4 space-y-5 text-lg leading-relaxed text-gray-300">
            <p>
              We cannot undo what has happened. We cannot take away the pain of a mother who has lost a
              child, a child who has lost a parent, or a family whose lives have been forever changed
              by violence.
            </p>
            <p className="font-serif text-2xl font-bold text-white">But we can stand beside them.</p>
            <p>
              We can listen when others turn away. We can help amplify voices that deserve to be heard.
              We can demand answers when questions remain unanswered. We can work toward a future where
              fewer families have to experience the heartbreak that inspired this organization.
            </p>
            <p>
              We know that behind every name is a story. Behind every story is a family. And behind
              every family is a lifetime of memories that deserve to be honored.
            </p>
            <p className="font-serif text-2xl font-bold text-white">We are Their Names Carry On.</p>
            <p>
              We stand for the families. We stand for the forgotten. We stand for accountability,
              compassion, and change.
            </p>
            <p>
              Because their lives mattered. Their stories matter. And as long as we have a voice, their
              names will carry on.
            </p>
          </div>
          <p className="mt-10 border-y border-gray-800 py-6 text-center font-serif text-xl text-gold-light">
            Turning Pain Into Purpose. Turning Voices Into Change.
          </p>
        </section>

        <section
          className="mt-16 rounded-lg border border-amber-700/40 bg-amber-950/20 p-5 text-sm leading-6 text-amber-100/90"
          aria-labelledby="status-heading"
        >
          <h2 id="status-heading" className="text-xs font-semibold uppercase tracking-wider text-amber-300">
            Our status
          </h2>
          <p className="mt-2">
            Their Names Carry On is a mission-driven community advocacy project. It is not a licensed
            or registered nonprofit, donations are not tax-deductible, and we are still building the
            financial infrastructure to publish a full accounting of funds. Nothing on this site
            should be read as a claim of charitable registration or tax-exempt status.
          </p>
        </section>

        <section className="mt-16" aria-labelledby="editorial-standard">
          <h2 id="editorial-standard" className="mb-6 font-serif text-3xl font-bold">Editorial Standard</h2>
          <div className="space-y-4">
            {editorialTypes.map((item) => (
              <div key={item.type} className="rounded-lg border border-gray-800 bg-black/40 p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <EditorialBadge type={item.type} />
                  <h3 className="font-semibold text-white">{item.label}</h3>
                </div>
                <p className="mt-2 text-sm text-gray-400">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="transparency">
          <h2 id="transparency" className="mb-6 font-serif text-3xl font-bold">Transparency</h2>
          <p className="text-gray-400">
            Their Names Carry On follows a documented editorial process. Corrections are issued openly;
            material changes are noted on the relevant case page. We do not accept payment for
            coverage, and we keep any potential conflicts of interest disclosed on request.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

