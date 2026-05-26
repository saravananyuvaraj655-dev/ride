import {
  Html,
  Head,
  Main,
  NextScript
} from "next/document";

export default function Document() {

  return (

    <Html>

      <Head>

        <meta
          name="theme-color"
          content="#16a34a"
        />

        <link
          rel="manifest"
          href="/manifest.json"
        />

        <link
          rel="apple-touch-icon"
          href="/logo192.png"
        />

      </Head>

      <body>

        <Main />

        <NextScript />

      </body>

    </Html>
  );
}