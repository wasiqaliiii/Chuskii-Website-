import "../styles/brewing-intro.css";
import "../styles/globals.css";
import "../styles/botanical.css";
import "../styles/teahouse.css";
import "../styles/courtyard.css";
import { Layout } from "../components/Shop";
import type { AppProps } from "next/app";
export default function App({ Component, pageProps }: AppProps) {
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}
