import { useEffect, useRef } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { rightsGuideHtml, rightsGuideSections, rightsGuideVerified } from '@/data/rights-guide';
import styles from '@/styles/rights-guide.module.css';

export default function KnowYourRightsPage() {
  const docRef = useRef<HTMLDivElement>(null);

  // The guide is static HTML, so its two kinds of button are wired up here:
  // "Copy" puts a script line on the clipboard, and "Print wallet card" prints only the card.
  useEffect(() => {
    const doc = docRef.current;
    if (!doc) return undefined;

    const flash = (button: HTMLButtonElement, text: string) => {
      const original = button.dataset.label || button.textContent || 'Copy';
      button.dataset.label = original;
      button.textContent = text;
      window.setTimeout(() => {
        button.textContent = original;
      }, 1600);
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const copy = target?.closest<HTMLButtonElement>('button.copy');
      if (copy) {
        navigator.clipboard
          .writeText(copy.getAttribute('data-copy') || '')
          .then(() => flash(copy, 'Copied'))
          .catch(() => flash(copy, 'Copy failed'));
        return;
      }
      if (target?.closest('[data-print-wallet]')) {
        document.body.classList.add('print-card');
        window.print();
      }
    };
    const afterPrint = () => document.body.classList.remove('print-card');

    doc.addEventListener('click', onClick);
    window.addEventListener('afterprint', afterPrint);
    return () => {
      doc.removeEventListener('click', onClick);
      window.removeEventListener('afterprint', afterPrint);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Head>
        <title>Know Your Rights in Colorado | Their Names Carry On</title>
        <meta
          name="description"
          content="What to say when police stop you in Colorado: traffic stops, street stops, your front door, arrests, recording police, protests, ICE, young people, crisis calls and discrimination, with sources."
        />
      </Head>
      <Header />
      <div className={styles.layout}>
        <nav className={styles.toc} aria-label="On this page">
          <p className={styles.tocTitle}>On this page</p>
          <ul>
            {rightsGuideSections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.label}</a>
              </li>
            ))}
          </ul>
          <p className={styles.tocNote}>
            Sources checked {rightsGuideVerified}.{' '}
            <Link href="/rights-card">One-page printable version</Link>, which also covers
            child-protection caseworkers.
          </p>
        </nav>
        <main>
          {/* Static content generated from the reviewed guide; see data/rights-guide.ts. */}
          <div ref={docRef} className={styles.doc} dangerouslySetInnerHTML={{ __html: rightsGuideHtml }} />
        </main>
      </div>
      <Footer />
    </div>
  );
}
