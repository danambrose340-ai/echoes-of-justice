import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" type="image/svg+xml" href="/images/brand/their-names-carry-on-mark.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Their Names Carry On',
              url: 'https://theirnamescarryon.netlify.app',
              logo: 'https://theirnamescarryon.netlify.app/images/brand/their-names-carry-on-social.png',
              description:
                'Born from loss and driven by truth, Their Names Carry On stands for remembrance, accountability, healing, and change.',
              areaServed: 'US-CO',
            }),
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

