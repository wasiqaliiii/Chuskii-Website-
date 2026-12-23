import Link from "next/link";
import Seo from "../../components/Seo";
import { botanicals } from "../../lib/botanicals";
import products from "../../lib/products.json";
import { ProductImage, ProductActions } from "../../components/Collection";
import { Flower, Icon } from "../../components/Ornaments";
import { origin } from "../../lib/site";
export function getStaticPaths() {
  return {
    paths: products.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  return { props: { p: products.find((p) => p.slug === params.slug) } };
}
export default function Product({ p }) {
  const herb = botanicals.find((h) => h.blend === p.slug);
  const path = "/blends/" + p.slug + "/";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: origin + "/art/" + p.image + ".webp",
    brand: { "@type": "Brand", name: "Chuskii" },
    offers: p.packs.map(([n, price]) => ({
      "@type": "Offer",
      name: n + " tea bags",
      sku: p.slug + "-" + n,
      price,
      priceCurrency: "PKR",
      url: origin + path,
    })),
  };
  return (
    <>
      <Seo
        path={path}
        title={p.name + " | Chuskii"}
        description={
          p.description.split(". ")[0] +
          ". Explore pack sizes and order anywhere in Pakistan."
        }
        image={"/art/" + p.image + ".webp"}
        schema={schema}
      />
      <div className="shell detail-shell">
        <Link className="text-link back" href="/blends/">
          All tea blends
        </Link>
        <section className="detail">
          <div className="detail-photo">
            <ProductImage p={p} eager />
          </div>
          <div>
            <div className="eyebrow">
              <Flower color={p.color} size={18} />
              {p.kind} · Tea bags
            </div>
            <h1>
              {p.name}
              <span style={{ color: p.color }}>.</span>
            </h1>
            <p className="lead">{p.notes}</p>
            <p>{p.description}</p>
            <ProductActions key={p.slug} product={p} />
            <p className="delivery-note">
              <Icon type="pin" size={17} />
              Nationwide delivery across Pakistan
            </p>
          </div>
        </section>
        <div className="details-grid">
          <section>
            <h2>Ingredients</h2>
            <p>{p.ingredients.join(" · ")}</p>
 <Link className="text-link" href={"/beyond-the-brew/"+p.slug+"/"}>Read the blend field notes</Link>
            <p>No artificial flavouring or preservatives.</p>
          </section>
          <section>
            <h2>Your moment</h2>
            <p>{p.moment}.</p>
            {p.slug === "pakhair-peshawar" && <p>Contains caffeine.</p>}
          </section>
          <section>
            <h2>How to brew</h2>
            <p>One bag, hot water, four minutes. Lift out the bag and sip.</p>
            <Link className="text-link" href="/brew-guide/">
              Brew guide
            </Link>
          </section>
        </div>
        <section className="product-botanical">
          <img
            src={"/art/botanical-" + herb.key + ".avif"}
            width="320"
            height="240"
            alt={herb.alt}
            loading="lazy"
          />
          <div>
            <span className="eyebrow">Ingredient spotlight · {herb.name}</span>
            <h2>{herb.title}</h2>
            <p>{herb.text}</p>
          </div>
        </section>
        <div className="related">
          <b>Explore the other blends</b>
          {products
            .filter((x) => x.slug !== p.slug)
            .map((x) => (
              <Link
                className="text-link"
                href={"/blends/" + x.slug + "/"}
                key={x.slug}
              >
                {x.name}
              </Link>
            ))}
        </div>
      </div>
    </>
  );
}
