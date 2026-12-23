import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import { useShop } from "../components/Shop";
import BagItems from "../components/BagItems";
import { Flower, Icon } from "../components/Ornaments";
import { bagSubtotal, orderText, whatsappOrderUrl } from "../lib/bag";
import { createInvoice, invoiceDetails } from "../lib/invoice";
import { money } from "../lib/site";
import styles from "../styles/Checkout.module.css";

function Field({
  label,
  name,
  optional = false,
  wide = false,
  multiline = false,
  ...attributes
}) {
  const Input = multiline ? "textarea" : "input";
  return (
    <label className={wide ? styles.wide : undefined}>
      <span>
        {label}
        {optional && <small> (optional)</small>}
      </span>
      <Input name={name} required={!optional} {...attributes} />
    </label>
  );
}

export default function Checkout() {
  const { bag, update, ready } = useShop();
  const [prepared, setPrepared] = useState(null);
  const [showText, setShowText] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const inFlight = useRef(false);
  const bagKey = JSON.stringify(bag);
  const currentBag = useRef(bagKey);
  currentBag.current = bagKey;
  const validOrder = prepared?.bagKey === bagKey ? prepared : null;
  const [pdfUrl, setPdfUrl] = useState("");
  useEffect(() => {
    if (!validOrder) {
      setPdfUrl("");
      return;
    }
    const url = URL.createObjectURL(validOrder.file);
    setPdfUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [validOrder]);
  async function sharePdf() {
    if (!validOrder) return;
    setError("");
    try {
      await navigator.share({
        files: [validOrder.file],
        text: validOrder.message,
        title: "Chuskii invoice " + validOrder.number,
      });
    } catch (error) {
      if (error.name !== "AbortError")
        setError("Choose Open store chat below and attach the downloaded PDF.");
    }
  }
  async function checkout(event) {
    event.preventDefault();
    if (!bag.length || inFlight.current) return;
    const form = event.currentTarget;
    const values = () =>
      Object.fromEntries(
        [...new FormData(form)].map(([key, value]) => [
          key,
          String(value).trim(),
        ]),
      );
    const delivery = values();
    for (const name of ["name", "address", "area", "city"]) {
      if (!delivery[name]) {
        const field = form.elements.namedItem(name);
        field.setCustomValidity("Please complete this field.");
        field.reportValidity();
        return;
      }
    }
    const digits = delivery.phone.replace(/[\s()-]/g, "");
    if (!/^(?:0\d{9,10}|\+[1-9]\d{7,14}|92\d{10})$/.test(digits)) {
      form.elements.phone.setCustomValidity(
        "Enter a Pakistani number, or use + and the country code for an international number.",
      );
      form.elements.phone.reportValidity();
      return;
    }
    const preview = event.nativeEvent.submitter?.value === "review";
    const key = JSON.stringify(delivery);
    const previous = validOrder?.deliveryKey === key ? validOrder : null;
    const invoice =
      previous?.invoice || invoiceDetails(createInvoice(bag, delivery.name));
    const chat = whatsappOrderUrl(bag, delivery, invoice);
    const fileSharing =
      typeof navigator.share === "function" &&
      navigator.canShare?.({
        files: [
          new File(["%PDF-1.7"], "invoice.pdf", { type: "application/pdf" }),
        ],
      });
    if (!preview && chat && !fileSharing) {
      window.open(chat, "_blank", "noopener,noreferrer");
    }
    inFlight.current = true;
    setPending(true);
    setError("");
    try {
      let order = validOrder?.deliveryKey === key ? validOrder : null;
      if (!order) {
        const { makePdf } = await import("../lib/invoice-pdf");
        const file = await makePdf(invoice, delivery);
        order = {
          bagKey,
          deliveryKey: key,
          invoice,
          file,
          number: invoice.number,
          message: orderText(bag, delivery, invoice),
          chat,
        };
      }
      if (bagKey !== currentBag.current || JSON.stringify(values()) !== key) {
        setError("Your order changed. Review the details and continue again.");
        return;
      }
      setPrepared(order);
      setShowText(preview);
      if (!preview) {
        const { savePdf } = await import("../lib/invoice-pdf");
        if (fileSharing) {
          try {
            await navigator.share({
              files: [order.file],
              text: order.message,
              title: "Chuskii invoice " + order.number,
            });
          } catch (shareError) {
            if (shareError.name !== "AbortError")
              setError(
                "Your invoice is ready. Tap Share PDF and order below, then choose WhatsApp.",
              );
          }
        }
        savePdf(order.file);
      }
    } catch {
      setError(
        "We couldn’t prepare your invoice. Check your connection and try again.",
      );
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }
  return (
    <>
      <Head>
        <title>Checkout | Chuskii</title>
        <meta name="robots" content="noindex,follow" />
      </Head>
      <div className={"shell " + styles.page}>
        <div className="eyebrow">
          <Flower size={17} />
          Chuskii tea house
        </div>
        <h1>
          Checkout<span>.</span>
        </h1>
        {!ready ? (
          <p role="status">Loading your bag…</p>
        ) : !bag.length ? (
          <section className={styles.empty}>
            <Icon type="bag" size={34} />
            <h2>Your bag is empty.</h2>
            <Link className="cta" href="/blends/">
              Shop the teas
            </Link>
          </section>
        ) : (
          <form
            method="post"
            className={styles.layout}
            onSubmit={checkout}
            onInput={(e) => {
              if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) e.target.setCustomValidity("");
              setPrepared(null);
              setError("");
              setShowText(false);
            }}
          >
            <div className={styles.details}>
              <section aria-labelledby="contact-heading">
                <h2 id="contact-heading">Contact details</h2>
                <div className={styles.fields}>
                  <Field
                    label="Full name"
                    name="name"
                    autoComplete="name"
                    maxLength={90}
                    wide
                  />
                  <Field
                    label="Phone number"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="03XX XXXXXXX"
                    maxLength={24}
                  />
                  <Field
                    label="Email address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={120}
                    optional
                  />
                </div>
              </section>
              <section aria-labelledby="delivery-heading">
                <h2 id="delivery-heading">Delivery address</h2>
                <p>We deliver across Pakistan.</p>
                <div className={styles.fields}>
                  <Field
                    label="House, street and block"
                    name="address"
                    autoComplete="street-address"
                    placeholder="House or flat number, street and block"
                    maxLength={220}
                    wide
                    multiline
                    rows={2}
                  />
                  <Field
                    label="Area or neighbourhood"
                    name="area"
                    autoComplete="address-level3"
                    placeholder="Area, town or village"
                    maxLength={90}
                  />
                  <Field
                    label="City"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="e.g. Karachi"
                    maxLength={80}
                  />
                  <Field
                    label="Nearby landmark"
                    name="landmark"
                    maxLength={100}
                    optional
                    wide
                  />
                  <Field
                    label="Delivery notes"
                    name="notes"
                    placeholder="Anything the rider should know?"
                    multiline
                    rows={2}
                    maxLength={220}
                    optional
                    wide
                  />
                </div>
              </section>
            </div>
            <aside className={styles.summary} aria-labelledby="summary-heading">
              <h2 id="summary-heading">Your order</h2>
              <BagItems bag={bag} update={update} />
              <div className={styles.subtotal} aria-live="polite">
                <strong>Tea subtotal</strong>
                <strong>{money(bagSubtotal(bag))}</strong>
              </div>
              <p>
                Delivery charges and payment are confirmed by Chuskii on
                WhatsApp.
              </p>
              <button
                type="submit"
                disabled={pending}
                className={"cta " + styles.submit}
              >
                {pending ? "Preparing PDF…" : "Checkout on WhatsApp"}
              </button>
              <p className={styles.hint}>
                Choose WhatsApp and Chuskii (+92 326 4517526) to share the PDF
                and order. If your device opens the chat directly, attach the
                downloaded PDF.
              </p>
              <button
                type="submit"
                disabled={pending}
                value="review"
                className={"text-link " + styles.review}
              >
                Preview PDF invoice
              </button>
              {error && <p role="alert">{error}</p>}
              {validOrder && (
                <div className={styles.recovery} aria-live="polite">
                  <strong>{validOrder.file.name}</strong>
                  {typeof navigator.share === "function" &&
                  navigator.canShare?.({ files: [validOrder.file] }) ? (
                    <>
                      <p>
                        Choose WhatsApp, select Chuskii at +92 326 4517526, then
                        tap Send.
                      </p>
                      <button type="button" className="cta" onClick={sharePdf}>
                        Share PDF and order…
                      </button>
                    </>
                  ) : (
                    <p>
                      Open the store chat, attach the downloaded PDF under
                      Document, then send it with the prefilled order.
                    </p>
                  )}
                  <div className={styles.invoiceLinks}>
                    {validOrder.chat && (
                      <a
                        href={validOrder.chat}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open WhatsApp again
                      </a>
                    )}
                    {pdfUrl && (
                      <a href={pdfUrl} target="_blank" rel="noreferrer">
                        Open PDF
                      </a>
                    )}
                    {pdfUrl && (
                      <a href={pdfUrl} download={validOrder.file.name}>
                        Download PDF
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowText(!showText)}
                    >
                      {showText ? "Hide preview" : "Preview PDF and message"}
                    </button>
                  </div>
                  {showText && pdfUrl && (
                    <object
                      className={styles.pdfViewer}
                      data={pdfUrl}
                      type="application/pdf"
                      aria-label="PDF invoice preview"
                    >
                      <a href={pdfUrl} target="_blank" rel="noreferrer">
                        Open your PDF invoice
                      </a>
                    </object>
                  )}
                  {showText && (
                    <label className={styles.fallback}>
                      Your WhatsApp message
                      <textarea
                        readOnly
                        value={validOrder.message}
                        rows={10}
                        onFocus={(e) => e.target.select()}
                      />
                    </label>
                  )}
                </div>
              )}
            </aside>
          </form>
        )}
      </div>
    </>
  );
}
