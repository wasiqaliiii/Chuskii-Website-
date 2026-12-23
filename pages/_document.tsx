import { Html, Head, Main, NextScript } from "next/document";
export default function Document() {
  return (
    <Html lang="en-PK">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#173e33" />
        <link
          rel="preload"
          href="/fonts/Fraunces_700Bold.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link rel="preload" href="/fonts/Fraunces_400Regular_Italic.woff" as="font" type="font/woff" crossOrigin="anonymous"/>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
