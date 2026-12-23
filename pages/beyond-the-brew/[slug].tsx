import Link from "next/link";
import BrewNavigation from "../../components/BrewNavigation";
import { useState } from "react";
import Seo from "../../components/Seo";
import { fieldNotes } from "../../lib/field-notes";
import styles from "../../styles/FieldNotes.module.css";
function ColourStudy() {
  const [position, setPosition] = useState(17);
  const text =
    position < 36
      ? "Acidic · red to pink"
      : position < 66
        ? "Near neutral · violet"
        : "Alkaline · blue to green";
  const stops = [
    [174, 32, 65],
    [143, 65, 134],
    [84, 78, 153],
    [51, 127, 122],
  ];
  const step = Math.min((position / 100) * 3, 2.999),
    i = Math.floor(step);
  const color =
    "rgb(" +
    stops[i]
      .map((n, k) => Math.round(n + (stops[i + 1][k] - n) * (step - i)))
      .join(",") +
    ")";
  return (
    <section className={styles.experiment}>
      <div
        className={styles.cup}
        style={{ "--liquid": color }}
        aria-hidden="true"
      >
        <i />
      </div>
      <div>
        <h3>Explore the colour scale</h3>
        <p>
          Move the slider to see how acidity can shift the colour of a hibiscus
          sample.
        </p>
        <label htmlFor="ph-scale">{text}</label>
        <input
          id="ph-scale"
          type="range"
          min="0"
          max="100"
          value={position}
          aria-valuetext={text}
          onChange={(e) => setPosition(Number(e.target.value))}
        />
        <div className={styles.ends}>
          <span>More acidic</span>
          <span>More alkaline</span>
        </div>
        <small>
          Colours are illustrative. Concentration, temperature and preparation
          also affect the result.
        </small>
      </div>
    </section>
  );
}
export default function Guide({ slug }) {
  const g = fieldNotes[slug];
  return (
    <article className={"shell " + styles.journal}>
      <Seo
        path={"/beyond-the-brew/" + slug + "/"}
        title={g.title + " Field Notes | Chuskii"}
        description={g.intro}
      />
      <BrewNavigation slug={slug} />
      <header className={styles.cover}>
        <div>
          <span className="eyebrow">{g.caffeine}</span>
          <h1>{g.title}</h1>
          <p>{g.intro}</p>
        </div>
        <img
          src={"/journal/cover-" + g.cover + ".webp"}
          width="320"
          height="240"
          alt={g.title + " journal illustration"}
        />
      </header>
      <section className={styles.pantry}>
        <h2>Meet the ingredients</h2>
        <div className={styles.ingredientGrid}>
          {g.ingredients.map(([name, note]) => (
            <details key={name}>
              <summary>
                <img
                  src={
                    "/journal/ingredient-" +
                    name.toLowerCase().split(" ")[0] +
                    ".webp"
                  }
                  width="480"
                  height="480"
                  loading="lazy"
                  alt=""
                />
                <span>{name}</span>
              </summary>
              <p>{note}</p>
            </details>
          ))}
        </div>
      </section>
      <div className={styles.spread}>
        <section>
          <h2>Flavour notes</h2>
          <p>
            {
              {
                "refresh-hibiscus":
                  "Floral, bright and gently tangy, with a herbal finish.",
                "pakhair-peshawar":
                  "Fresh, fragrant jasmine with a traditional qehwa character.",
                "calm-chamomile":
                  "Soft floral aromas and a light herbal finish.",
              }[slug]
            }
          </p>
        </section>
        <section>
          <h2>{g.headline}</h2>
          <p>{g.body}</p>
        </section>
      </div>
      {slug === "refresh-hibiscus" && <ColourStudy />}
      <section className={styles.brewing}>
        <div>
          <h2>Brew your cup</h2>
          <p>
            Pour 200 ml of hot water over one bag. Steep for four minutes, then
            lift the bag out.
          </p>
        </div>
        <Link className="cta" href={"/blends/" + slug + "/"}>
          Shop {g.title}
        </Link>
        <Link className="text-link" href="/brew-guide/">
          Brew timer
        </Link>
      </section>
      <nav className={styles.more} aria-label="Other blend guides">
        {Object.entries(fieldNotes)
          .filter(([key]) => key !== slug)
          .map(([key, note]) => (
            <Link
              className="text-link"
              key={key}
              href={"/beyond-the-brew/" + key + "/"}
            >
              {note.title} field notes
            </Link>
          ))}
      </nav>
    </article>
  );
}
export function getStaticPaths() {
  return {
    paths: Object.keys(fieldNotes).map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}
