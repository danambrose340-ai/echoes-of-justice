import type { AppProps } from 'next/app';
import Head from 'next/head';
import ButtonEffects from '@/components/ButtonEffects';
import '@/styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="theme-color" content="#000000" />
        {/* Link previews need an absolute PNG address. Update the host when the custom domain is attached. */}
        <meta property="og:image" content="https://theirnamescarryon.netlify.app/images/brand/their-names-carry-on-social.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Their Names Carry On" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <ButtonEffects />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div id="main-content">
        <Component {...pageProps} />
      </div>
    </>
  );
}

