// pages/_app.js
import Head from "next/head";
import "../styles/globals.css";

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>EKAANT Retreat – Agro Tourism</title>
        <meta
          name="description"
          content="Ekaant – Agro Tourism Retreat near Bor Tiger Reserve, Maharashtra"
        />
        <link rel="icon" href="/images/EKAANT_LOGO.png" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
