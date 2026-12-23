import Link from "next/link";
import { fieldNotes } from "../lib/field-notes";
import styles from "../styles/FieldNotes.module.css";
export default function BrewNavigation({ slug }: { slug?: string }) {
  return (
    <nav aria-label="Beyond the Brew guides" className={styles.brewNav}>
      <Link href="/beyond-the-brew/" aria-current={!slug ? "page" : undefined}>
        Beyond the Brew
      </Link>
      {Object.entries(fieldNotes).map(([id, g]) => (
        <Link
          key={id}
          href={"/beyond-the-brew/" + id + "/"}
          aria-current={id === slug ? "page" : undefined}
        >
          {g.title}
        </Link>
      ))}
    </nav>
  );
}
