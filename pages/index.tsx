import Link from "next/link";
import Head from "next/head";
import Seo from "../components/Seo";
import { Flower, Icon } from "../components/Ornaments";
import { Collection } from "../components/Collection";
import BotanicalGarden from "../components/BotanicalGarden";
import Teahouse from "../components/Teahouse";
import { origin } from "../lib/site";

export default function Home() {
  return (
    <>
      <Seo
        title="Chuskii | Pakistani Qehwa & Herbal Tea Bags"
        description="Discover three Pakistani qehwa and herbal tea blends. Explore their ingredients, compare packs and order Chuskii for delivery across Pakistan."
        image="/art/lahore-scene.webp"
        schema={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Chuskii",
          url: origin,
          logo: origin + "/art/logo.webp",
        }}
      />
      <Head>
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href="/art/lahore-scene-small.avif"
          media="(max-width: 700px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href="/art/lahore-scene.avif"
          media="(min-width: 701px)"
          fetchPriority="high"
        />
      </Head>
      <Teahouse />
      <Collection />
      <section className="shell gift-feature"><img src="/art/gifting.webp" alt="Three Chuskii blends in kraft gift pouches" loading="lazy"/><div><span className="eyebrow">Gifting</span><h2>A cup for someone else.</h2><p>A small pouch of tea is an easy, thoughtful gift. Good for a birthday, an Eid visit, a thank-you, a host, a colleague, a friend from university, or a care package.</p><p>Pair Pakhair Peshawar for the host and Refresh for the friend who is always studying. Or send Calm to whoever has had a long week.</p><Link className="cta" href="/blends/">Order a gift</Link></div></section>
      <BotanicalGarden />
      <section className="shell home-brew">
        <Flower size={36} />
        <h2>
          Beyond <em>the brew.</em>
        </h2>
        <div>
          <p>
            Explore hibiscus colour, qehwa traditions and the flowers in a
            chamomile infusion.
          </p>
          <Link className="text-link" href="/beyond-the-brew/">
            Read the blend guides
          </Link>
        </div>
      </section>
      <section className="kettle-story">
        <div className="shell kettle-grid">
          <div className="kettle-art">
            <img
              src="/art/truck-teahouse-mobile.avif"
              loading="lazy"
              width="640"
              height="480"
              alt="A miniature Pakistani truck with hand-painted floral panels and a brass kettle"
            />
          </div>
          <div>
            <span className="eyebrow">
              <Flower size={18} />
              The Chuskii story
            </span>
            <h2>
              From the food lab
              <br />
              <em>to the tea shelf.</em>
            </h2>
            <p>
              It began in a food technology class in Pakistan. Three prototypes,
              over 300 samples and a lot of conversations shaped the teas we
              brew today.
            </p>
            <Link className="text-link" href="/story/">
              Meet Shafaq and Zunairah
            </Link>
          </div>
        </div>
      </section>
      <section className="shell home-brew">
        <Icon type="clock" size={40} />
        <h2>
          Brew for <em>four minutes.</em>
        </h2>
        <div>
          <p>
            Drop a tea bag in your cup, pour 200 ml of hot water and watch the colour come
            in.
          </p>
          <Link className="text-link" href="/brew-guide/">
            Brew guide and timer
          </Link>
        </div>
      </section>
    </>
  );
}
