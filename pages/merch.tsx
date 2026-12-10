import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AccessoryCard, ApparelCard } from '@/components/MerchCard';
import { accessories, apparel, ORDERING_OPEN } from '@/data/merch';
import type { ApparelGroup } from '@/data/merch';

const APPAREL_GROUPS: ApparelGroup[] = ['The Collection', 'Memorial', 'Message Designs'];
const headingId = (group: string) => `merch-${group.toLowerCase().replace(/\s+/g, '-')}`;
const GRID = 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3';

export default function MerchPage() {
  const visible = apparel.filter((item) => !item.hidden);
  const sections = APPAREL_GROUPS.map((group) => ({
    group,
    items: visible.filter((item) => item.group === group),
  })).filter((section) => section.items.length > 0);

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-12">
        <header className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Community Store</p>
          <h1 className="mt-2 font-serif text-4xl font-bold">Merchandise</h1>
          <p className="mt-3 max-w-2xl text-gray-400">
            {ORDERING_OPEN
              ? 'Our original collection, printed under our first name, Echoes of Justice. Tees and hoodies are printed to order and shipped by our print partner. Pick a style and color, then choose Buy to select your size and check out on their store. Accessories are coming soon.'
              : 'Our original collection, printed under our first name, Echoes of Justice. Ordering is not open yet. Prices, sizes and shipping details will be posted here when it opens.'}
          </p>
        </header>

        {sections.map(({ group, items }) => (
          <section key={group} className="mb-12" aria-labelledby={headingId(group)}>
            <h2 id={headingId(group)} className="mb-6 font-serif text-2xl font-bold">{group}</h2>
            <div className={GRID}>
              {items.map((item) => (
                <ApparelCard key={item.slug} item={item} />
              ))}
            </div>
          </section>
        ))}

        <section className="mb-12" aria-labelledby="merch-accessories">
          <h2 id="merch-accessories" className="mb-6 font-serif text-2xl font-bold">Accessories</h2>
          <div className={GRID}>
            {accessories.map((item) => (
              <AccessoryCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
