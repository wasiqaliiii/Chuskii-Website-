import Link from "next/link";
import BrewNavigation from "../../components/BrewNavigation";
import Seo from "../../components/Seo";
import { fieldNotes } from "../../lib/field-notes";
import styles from "../../styles/FieldNotes.module.css";
export default function Beyond() {
  return (
    <section className={"shell " + styles.journal}>
      <Seo
        path="/beyond-the-brew/"
        title="Beyond the Brew | Chuskii"
        description="Explore the ingredients, caffeine, colour and brewing traditions behind the three Chuskii teas."
      />
      <img
        className={styles.banner}
        src="/journal/cover-landing.webp"
        alt=""
        width="1440"
        height="576"
      />
      <BrewNavigation />
      <header className={styles.intro}>
        <p className="eyebrow">The Chuskii tea journal</p>
        <h1>
          Beyond <em>the brew.</em>
        </h1>
        <p>
          Follow the colour of hibiscus, the scent of jasmine and the flowers in
          a chamomile infusion. Pick a blend to see what goes into your cup.
        </p>
      </header>
      <h2>Pick your cup</h2>
      <div className={styles.guides}>
        {Object.entries(fieldNotes).map(([slug, g]) => (
          <Link key={slug} href={"/beyond-the-brew/" + slug + "/"}>
            <img
              src={"/journal/cover-" + g.cover + ".webp"}
              alt=""
              width="320"
              height="240"
            />
            <div>
              <small>{g.caffeine}</small>
              <h2>{g.title}</h2>
              <p>{g.headline}</p>
            </div>
          </Link>
        ))}
      </div>
      <a
        className={"text-link " + styles.original}
        href="https://thoracic-colony-620.notion.site/CHUSKII-Beyond-the-Brew-40bdd00751b9811c8ac0e7eb908bb2ea"
        target="_blank"
        rel="noreferrer"
      >
        Open the original Chuskii journal
      </a>
    </section>
  );
}
