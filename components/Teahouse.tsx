import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useShop } from "./Shop";
import { money } from "../lib/site";
import products from "../lib/products.json";

const shelf = ["pakhair", "refresh", "calm"].map((image) =>
  products.find((p) => p.image === image),
);

export default function Teahouse() {
  const { add, openFinder } = useShop();
  const [selected, setSelected] = useState(null);
  const [paused, setPaused] = useState(false);
  const scene = useRef(null);
  const pins = useRef({});
  const activeCard = useRef(null);
  const locked = useRef(null);
  const closeTimer = useRef(null);
  function dismiss() {
    clearTimeout(closeTimer.current);
    locked.current = null;
    setSelected(null);
  }
  function hover(product, event) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    if (locked.current !== product.slug) locked.current = null;
    setSelected(product);
  }
  function leave(product, event) {
    if (
      event.pointerType !== "mouse" ||
      locked.current === product.slug ||
      activeCard.current?.contains(document.activeElement)
    )
      return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(dismiss, 190);
  }
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    const root = scene.current;
    let visible = true;
    function updateVisibility() {
      root.dataset.resting = String(document.hidden || !visible);
    }
    const observer =
      typeof IntersectionObserver === "function" &&
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        updateVisibility();
      });
    if (observer) observer.observe(root);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      if (observer) observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!selected) return;
    const outside = (event) => {
      if (
        !activeCard.current?.contains(event.target) &&
        !event.target.closest(".blend-spot")
      )
        dismiss();
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        dismiss();
        pins.current[selected.slug]?.focus({ preventScroll: true });
      }
    };
    const initialScroll = window.scrollY;
    const scroll = () => {
      if (Math.abs(window.scrollY - initialScroll) > 28) dismiss();
    };
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [selected]);

  return (
    <section
      className="courtyard"
      ref={scene}
      data-tasting={Boolean(selected)}
      data-paused={paused}
      aria-labelledby="courtyard-title"
    >
      <div className="courtyard-world">
        <picture className="courtyard-landscape">
          <source
            media="(max-width: 700px)"
            type="image/avif"
            srcSet="/art/lahore-scene-small.avif"
          />
          <source type="image/avif" srcSet="/art/lahore-scene.avif" />
          <img
            src="/art/lahore-scene.webp"
            width="1672"
            height="941"
            alt="Three Chuskii teas on a traditional painted chest in a sunlit Lahori courtyard."
            fetchPriority="high"
          />
        </picture>
        <div className="courtyard-steam" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        {shelf.map((p) => {
          const active = selected?.slug === p.slug;
          return (
            <div
              key={p.slug}
              className={"blend-spot spot-" + p.image}
              data-open={active}
              onPointerEnter={(event) => hover(p, event)}
              onPointerLeave={(event) => leave(p, event)}
            >
              <span
                className="pouch-hover-area"
                aria-hidden="true"
                onPointerDown={() => {
                  if (locked.current === p.slug) dismiss();
                  else {
                    locked.current = p.slug;
                    setSelected(p);
                  }
                }}
              />
              <button
                ref={(el) => {
                  pins.current[p.slug] = el;
                }}
                type="button"
                className="blend-pin"
                aria-label={"Discover " + p.name}
                aria-expanded={active}
                aria-controls={"tasting-note-" + p.image}
                onClick={() => {
                  clearTimeout(closeTimer.current);
                  if (locked.current === p.slug) dismiss();
                  else {
                    locked.current = p.slug;
                    setSelected(p);
                  }
                }}
              >
                <span aria-hidden="true">+</span>
              </button>
              <div
                ref={active ? activeCard : undefined}
                id={"tasting-note-" + p.image}
                inert={!active}
                aria-hidden={!active}
                className="tasting-note"
                role="region"
                aria-label={p.name + " tasting notes"}
              >
                <div className="tasting-heading">
                  <span>{p.kind}</span>
                  <button
                    type="button"
                    aria-label="Close tasting notes"
                    onClick={() => {
                      dismiss();
                      pins.current[p.slug]?.focus({ preventScroll: true });
                    }}
                  >
                    ×
                  </button>
                </div>
                <h2>{p.name}</h2>
                <p>{p.ingredients.join(" · ")}</p>
                <div className="tasting-pack">
                  {p.packs[0][0]} tea bags <b>{money(p.packs[0][1])}</b>
                </div>
                <div className="tasting-actions">
                  <button
                    type="button"
                    onClick={() => {
                      pins.current[p.slug]?.focus({ preventScroll: true });
                      dismiss();
                      add(p.slug, p.packs[0][0]);
                    }}
                  >
                    Add to bag
                  </button>
                  <Link href={"/blends/" + p.slug + "/"}>View blend</Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="courtyard-heading">
        <p>Pakistani qehwa &amp; herbal tea</p>
        <h1 id="courtyard-title">
          Take a Chuskii,
          <br />
          <em>wherever you are</em>
        </h1>
      </div>
      <div className="courtyard-mist" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="courtyard-shop">
        <a href="#blends" className="cta">
          Shop the blends
        </a>
        <button type="button" className="cta scene-finder" onClick={openFinder}>
          Find my tea
        </button>
      </div>
      <button
        type="button"
        className="scene-motion"
        aria-label={paused ? "Play scene motion" : "Pause scene motion"}
        title={paused ? "Play scene motion" : "Pause scene motion"}
        onClick={() => setPaused(!paused)}
      >
        <svg
          viewBox="0 0 20 20"
          width="16"
          height="16"
          aria-hidden="true"
          fill="currentColor"
        >
          {paused ? (
            <path d="M6 3v14l11-7z" />
          ) : (
            <path d="M5 4h3v12H5zm7 0h3v12h-3z" />
          )}
        </svg>
      </button>
    </section>
  );
}
