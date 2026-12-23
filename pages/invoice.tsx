import Head from "next/head";
import { useEffect, useState } from "react";
import { readInvoice } from "../lib/invoice";
import { money } from "../lib/site";
import styles from "../styles/Checkout.module.css";

export default function InvoicePage() {
  const [invoice, setInvoice] = useState(null);
  const [error, setError] = useState("");
  const [working, setWorking] = useState(false);
  useEffect(() => {
    function load() {
      try {
        setInvoice(readInvoice(window.location.hash));
        setError("");
      } catch {
        setInvoice(null);
        setError("Open the complete invoice link from your order message.");
      }
    }
    load();
    window.addEventListener("hashchange", load);
    return () => window.removeEventListener("hashchange", load);
  }, []);
  async function download() {
    setWorking(true);
    setError("");
    try {
      const { makeInvoiceFile, downloadInvoice } =
        await import("../lib/invoice-document");
      downloadInvoice(await makeInvoiceFile(invoice));
    } catch {
      setError("The invoice could not be downloaded. Please try again.");
    } finally {
      setWorking(false);
    }
  }
  return (
    <>
      <Head>
        <title>Order invoice | Chuskii</title>
        <meta name="robots" content="noindex,nofollow" />
        <meta name="referrer" content="no-referrer" />
      </Head>
      <section className={"shell " + styles.invoicePage}>
        <h1>Order invoice.</h1>
        {error && <p role="alert">{error}</p>}
        {invoice ? (
          <>
            <div className={styles.invoiceMeta}>
              <strong>{invoice.number}</strong>
              <span>{invoice.date}</span>
            </div>
            <p>
              Bill to <strong dir="auto">{invoice.customer}</strong>
            </p>
            <ul className={styles.invoiceLines}>
              {invoice.lines.map((line) => (
                <li key={line.description}>
                  <div>
                    <strong>{line.description}</strong>
                    <small>
                      {line.qty} × {money(line.price)}
                    </small>
                  </div>
                  <b>{money(line.total)}</b>
                </li>
              ))}
            </ul>
            <div className={styles.subtotal}>
              <strong>Tea subtotal</strong>
              <strong>{money(invoice.subtotal)}</strong>
            </div>
            <p>Chuskii confirms delivery charges on WhatsApp.</p>
            <button
              type="button"
              className="cta"
              onClick={download}
              disabled={working}
            >
              {working ? "Preparing invoice…" : "Download Word invoice"}
            </button>
          </>
        ) : (
          !error && <p role="status">Opening invoice…</p>
        )}
      </section>
    </>
  );
}
