import "../styles/globals.css";
import "../styles/botanical.css";
import "../styles/teahouse.css";
import "../styles/courtyard.css";
import { Layout } from "../components/Shop";
export default function App({ Component, pageProps }) {
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}
