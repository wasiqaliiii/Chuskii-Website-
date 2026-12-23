import Seo from "../../components/Seo";
import { Collection } from "../../components/Collection";
export default function Blends() {
  return (
    <>
      <Seo
        path="/blends/"
        title="Shop Qehwa & Herbal Tea Blends | Chuskii"
        description="Choose from hibiscus, Peshawar-inspired qehwa and chamomile blends. Compare ingredients, pack sizes and prices in PKR."
      />
      <Collection standalone />
    </>
  );
}
