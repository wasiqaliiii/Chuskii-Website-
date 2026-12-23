import Link from "next/link";
import { useState } from "react";
import products from "../lib/products.json";
import { money } from "../lib/site";
import { Icon, Flower } from "./Ornaments";
import { useShop } from "./Shop";
import type { Product } from "../lib/types";
export function ProductActions({ product: p, compact = false }: {product: Product; compact?: boolean}) {
  const [size, setSize] = useState(p.packs[0][0]);
  const { add } = useShop();
  const price = p.packs.find(([n]) => n === size)[1];
  return (
    <div
      className={compact ? "product-actions shelf-actions" : "product-actions"}
    >
      <fieldset>
        <legend>{compact ? p.name + " pack size" : "Pack size"}</legend>
        <div className="pack-options">
          {p.packs.map(([n]) => (
            <button
              key={n}
              aria-pressed={size === n}
              onClick={() => setSize(n)}
            >
              {n} bags
            </button>
          ))}
        </div>
      </fieldset>
      <button className="cta" onClick={() => add(p.slug, size)}>
        <Icon type="bag" size={18} />
        Add to bag <span>·</span> {money(price)}
      </button>
    </div>
  );
}
export function ProductImage({ p, eager = false }: {p: Product; eager?: boolean}) {
  return (
    <picture>
      {!eager && (
        <source
          media="(max-width: 700px)"
          type="image/avif"
          srcSet={"/art/" + p.image + "-small.avif"}
        />
      )}
      <source type="image/avif" srcSet={"/art/" + p.image + ".avif"} />
      <img
        src={"/art/" + p.image + ".webp"}
        srcSet={`/art/${p.image}-small.webp 384w, /art/${p.image}.webp 724w`}
        sizes="(max-width:640px) 92vw, (max-width:900px) 45vw, 390px"
        width="724"
        height="724"
        loading={eager ? "eager" : "lazy"}
        alt={p.name + " pouch"}
      />
    </picture>
  );
}
export function Collection({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="blends" className="collection shell">
      <div className="shelf-intro">
        <Heading>
          The <em>blends.</em>
        </Heading>
        <p>
          Three flavours · From{" "}
          {money(
            Math.min(
              ...products.flatMap((p) => p.packs.map((pack) => pack[1])),
            ),
          )}
        </p>
      </div>
      <div className="cards tea-cards">
        {products.map((p, i) => (
          <article key={p.slug} style={{ "--tone": p.color, "--tint": p.tint }}>
            <Link className="photo" href={"/blends/" + p.slug + "/"}>
              <ProductImage p={p} eager={standalone && i === 0} />
            </Link>
            <div className="card-copy">
              <div className="shelf-kind">
                <Flower size={14} color={p.color} />
                {p.kind}
              </div>
              <h3>
                <Link href={"/blends/" + p.slug + "/"}>{p.name}</Link>
              </h3>
              <p>{p.notes}</p>
              <ProductActions product={p} compact />
              <Link
                className="text-link blend-details"
                href={"/blends/" + p.slug + "/"}
              >
                View {p.name} details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
