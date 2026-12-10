import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// The store is held back until the Their Names Carry On designs are ready.
// The product data is still in data/merch.ts and the cards in
// components/MerchCard.tsx; restore the grid here when the store opens.
export default function MerchPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Community Store</p>
        <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">Merchandise</h1>
        <p className="mt-8 font-serif text-3xl font-semibold text-gold">Coming soon</p>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-400">
          Our store is not open yet. Designs, prices and ordering details will be posted here when it opens.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/get-involved" className="btn rounded-full bg-forest px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white">
            Get involved
          </Link>
          <Link href="/contact" className="btn rounded-full border border-gray-700 px-6 py-3 text-sm font-semibold uppercase tracking-wide">
            Contact us
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
