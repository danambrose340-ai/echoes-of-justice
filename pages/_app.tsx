import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useEffect } from 'react';
import '@/styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  // Tell the button under the cursor where the cursor is, so its gold paint specks
  // appear around that spot (see the button rules in globals.css).
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('button, .btn') : null;
      if (!target) return;
      const box = target.getBoundingClientRect();
      target.style.setProperty('--paint-x', `${event.clientX - box.left}px`);
      target.style.setProperty('--paint-y', `${event.clientY - box.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <>
      <Head>
        <meta name="theme-color" content="#000000" />
        {/* Link previews need an absolute PNG address. Update the host when the custom domain is attached. */}
        <meta property="og:image" content="https://echoesofjustice.netlify.app/images/brand/their-names-carry-on-social.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Their Names Carry On" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div id="main-content">
        <Component {...pageProps} />
      </div>
    </>
  );
}

