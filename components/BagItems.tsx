import Link from "next/link";
import { getVariant, maxQuantity } from "../lib/bag";
import { money } from "../lib/site";
import { Icon } from "./Ornaments";

export default function BagItems({ bag, update }) {
  return (
    <ul className="cart-lines">
      {bag.map((r) => {
        const { product: p, price } = getVariant(r.slug, r.size);
        return (
          <li key={r.slug + ":" + r.size}>
            <img
              src={"/art/" + p.image + "-small.webp"}
              alt=""
              width="76"
              height="76"
            />
            <div>
              <Link href={"/blends/" + p.slug + "/"}>
                <b>{p.name}</b>
              </Link>
              <small>
                {r.size} tea bags · {money(price)}
              </small>
              <div className="qty">
                <button
                  type="button"
                  aria-label={`Decrease ${p.name} ${r.size}-bag quantity`}
                  onClick={() => update(r, -1)}
                >
                  <Icon size={14} type="minus" />
                </button>
                <span>{r.qty}</span>
                <button
                  type="button"
                  disabled={r.qty >= maxQuantity}
                  aria-label={`Increase ${p.name} ${r.size}-bag quantity`}
                  onClick={() => update(r, 1)}
                >
                  <Icon size={14} type="plus" />
                </button>
              </div>
              <button
                type="button"
                className="remove-line"
                aria-label={`Remove ${p.name} ${r.size}-bag pack`}
                onClick={() => update(r, -r.qty)}
              >
                Remove
              </button>
            </div>
            <strong>{money(price * r.qty)}</strong>
          </li>
        );
      })}
    </ul>
  );
}
