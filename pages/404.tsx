import Link from "next/link";
import Seo from "../components/Seo";
export default function NotFound() {
  return (
    <div className="shell editorial">
      <Seo
        title="Page not found | Chuskii"
        path="/404/"
        description="Find your way back to Chuskii’s tea shelf."
      />
      <div className="eyebrow">404</div>
      <h1>
        Back to the <em>tea shelf.</em>
      </h1>
      <Link className="cta" href="/blends/">
        Explore the blends
      </Link>
    </div>
  );
}
