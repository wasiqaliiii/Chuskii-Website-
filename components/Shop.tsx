import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { bagSubtotal, restoreBag } from "../lib/bag";
import Link from "next/link";
import BagItems from "./BagItems";
import { money } from "../lib/site";
import { Icon, Flower } from "./Ornaments";
import products from "../lib/products.json";
import type { BagLine, ShopState } from "../lib/types";
const ShopContext = createContext<ShopState | null>(null);
export const useShop = () => useContext(ShopContext);
const STORAGE = "chuskii-shopping-bag-v1";
export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Chuskii home">
      <img src="/art/logo-nav.webp" width="50" height="50" alt="" />
      <span>
        Chuskii<span className="brand-period">.</span>
      </span>
    </Link>
  );
}
const links = [
  ["Our teas", "/blends/"],
  ["Corporate Gifting", "/corporate-gifting/"],
  ["Where Chuskii has been", "/events/"],
  ["Ingredients", "/#ingredients"],
  ["Beyond the Brew", "/beyond-the-brew/"],
  ["Our story", "/story/"],
  ["Brew guide", "/brew-guide/"],
];
const primaryLinks = [["Shop teas", "/blends/"], ["Corporate Gifting", "/corporate-gifting/"], ["Our story", "/story/"], ["Events", "/events/"], ["Beyond the Brew", "/beyond-the-brew/"]];
export function Layout({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagLine[]>([]),
    [ready, setReady] = useState(false),
    [panel, setPanel] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const router = useRouter();
  useEffect(() => {
    const dismiss = () => { setPanel(""); setClosing(false); };
    router.events.on("routeChangeComplete", dismiss);
    return () => router.events.off("routeChangeComplete", dismiss);
  }, [router.events]);
  const home = router.pathname === "/";
  const marker = useRef(null);
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    if (!home || !marker.current || typeof IntersectionObserver !== "function")
      return;
    const observer = new IntersectionObserver(([entry]) =>
      setPinned(!entry.isIntersecting),
    );
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, [home]);
  useEffect(() => {
    try {
      setBag(restoreBag(JSON.parse(localStorage.getItem(STORAGE))));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(STORAGE, JSON.stringify(bag));
      } catch {}
  }, [bag, ready]);
  useEffect(() => {
    function sync(e) {
      if (e.key === STORAGE)
        try {
          setBag(restoreBag(JSON.parse(e.newValue)));
        } catch {}
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    const d = dialog.current;
    if (panel) {
      if (!d.open) d.showModal();
      document.body.style.overflow = "hidden";
    } else {
      d.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [panel]);
  useEffect(() => {
    if (!closing) return;
    const finish = window.setTimeout(() => {
      setPanel("");
      setClosing(false);
    }, 190);
    return () => window.clearTimeout(finish);
  }, [closing]);

  function closePanel() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setPanel("");
    else setClosing(true);
  }
  function add(slug, size) {
    setBag((old) => restoreBag([...old, { slug, size, qty: 1 }]));
    setPanel("bag");
  }
  function update(row, delta) {
    setBag((old) =>
      restoreBag(
        old.map((r) =>
          r.slug === row.slug && r.size === row.size
            ? { ...r, qty: r.qty + delta }
            : r,
        ),
      ),
    );
  }
  const qty = bag.reduce((n, x) => n + x.qty, 0);
  const subtotal = bagSubtotal(bag);
  return (
    <ShopContext.Provider
      value={{ add, bag, update, ready, openFinder: () => setPanel("finder") }}
    >
      <a href="#main-content" className="skip">
        Skip to content
      </a>
      {home ? (
        <div aria-hidden="true" ref={marker} className="masthead-marker" />
      ) : (
        <div className="announce">
          <Flower size={13} />
          <span>
            Nationwide delivery across Pakistan <b>·</b> Order on WhatsApp
          </span>
          <Flower size={13} />
        </div>
      )}
      <header
        className={home ? "header courtyard-header" : "header"}
        data-pinned={home && pinned}
      >
        <div className="shell nav">
          <Brand />
          <nav className="desktop-nav" aria-label="Primary">
            {primaryLinks.map(([t, h]) => (
              <Link
                key={h}
                aria-current={router.asPath === h ? "page" : undefined}
                href={h}
              >
                {t}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              className="bag-button"
              onClick={() => setPanel("bag")}
              aria-label={`My bag ${qty} packs`}
            >
              <Icon type="bag" size={17} />
              <span>My bag</span>
              <b>{qty}</b>
            </button>
            <button
              className="mobile-menu"
              onClick={() => setPanel("menu")}
              aria-label="Open menu"
            >
              <Icon type="menu" />
            </button>
          </div>
        </div>
      </header>
      <main id="main-content">{children}</main>
      <footer>
        <div className="shell foot-inside">
          <Brand />
          <p>Rooted in Pakistani qehwa. Made for right now.</p>
          <nav aria-label="Footer">
            {links.map(([t, h]) => (
              <Link key={h} href={h}>
                {t}
              </Link>
            ))}
            <Link href="/brew-guide/#faq">FAQs</Link>
          </nav>
        </div>
        <div className="shell site-credit">Powered by <a href="https://caelionyxsystems.com">Caelionyx Systems (Pvt.) Ltd.</a></div>
      </footer>
      <dialog
        className={"panel " + (panel === "bag" ? "basket-drawer" : "")}
        data-closing={closing}
        ref={dialog}
        onCancel={(event) => {
          event.preventDefault();
          closePanel();
        }}
        onClose={() => setPanel("")}
        onClick={(e) => {
          if (
            e.target === e.currentTarget &&
            e.clientX < e.currentTarget.getBoundingClientRect().left
          )
            closePanel();
        }}
        aria-labelledby="dialog-title"
      >
        <div className="panel-top">
          <p className="eyebrow">
            <Flower size={16} />
            Chuskii tea house
          </p>
          <button
            onClick={closePanel}
            className="round"
            aria-label="Close dialog"
          >
            <Icon type="close" />
          </button>
        </div>
        {panel === "menu" ? (
          <>
            <h2 id="dialog-title">Explore Chuskii.</h2>
            <nav className="menu-list">
              {links.map(([t, h]) => (
                <Link href={h} key={h} onClick={() => setPanel("")}>
                  {t}
                </Link>
              ))}
            </nav>
          </>
        ) : panel === "finder" ? (
          <>
            <h2 id="dialog-title">Find your Chuskii.</h2>
            <p>What kind of moment is it?</p>
            <div className="finder-list">
              {products.map((p, i) => (
                <Link href={"/blends/" + p.slug + "/"} key={p.slug}>
                  <Flower size={29} color={p.color} />
                  <span>
                    <b>
                      {
                        [
                          "I need something bright.",
                          "People are coming over.",
                          "It’s a quiet evening.",
                        ][i]
                      }
                    </b>
                    <small>
                      {p.name}
                    </small>
                  </span>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="basket-title">
              <h2 id="dialog-title">
                Your <em>bag.</em>
              </h2>
              <span aria-live="polite">
                {qty} {qty === 1 ? "pack" : "packs"}
              </span>
            </div>
            {bag.length ? (
              <>
                <div className="basket-body">
                  <BagItems bag={bag} update={update} />
                </div>
                <div className="basket-footer">
                  <div className="subtotal">
                    <b>Tea subtotal</b>
                    <b>{money(subtotal)}</b>
                  </div>
                  <p className="cart-note">
                    Enter your delivery details at checkout. We’ll confirm
                    delivery charges on WhatsApp.
                  </p>
                  <Link
                    href="/checkout/"
                    className="cta bag-checkout"
                    onClick={() => setPanel("")}
                  >
                    Continue to checkout
                  </Link>
                  <button className="text-link" onClick={closePanel}>
                    Continue shopping
                  </button>
                </div>
              </>
            ) : (
              <div className="empty basket-empty">
                <Icon type="cup" size={48} />
                <p>Your bag is waiting for its first blend.</p>
                <Link className="cta" href="/blends/">
                  Explore the blends
                </Link>
              </div>
            )}
          </>
        )}
      </dialog>
    </ShopContext.Provider>
  );
}
