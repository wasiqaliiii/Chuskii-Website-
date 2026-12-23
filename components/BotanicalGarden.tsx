import Link from "next/link";
import { useState } from "react";
import { botanicals } from "../lib/botanicals";
import products from "../lib/products.json";
import { Flower } from "./Ornaments";

export default function BotanicalGarden() {
  const [index, setIndex] = useState(0);
  const [wanted, setWanted] = useState(0);
  const [loaded, setLoaded] = useState({});
  const herb = botanicals[index];
  const blend = products.find((p) => p.slug === herb.blend);
  return (
    <section
      className="garden-section"
      style={{ "--blend-colour": blend.color, "--blend-wash": blend.tint }}
      id="ingredients"
      aria-labelledby="garden-heading"
    >
      <div className="shell garden-inner">
        <div className="garden-heading">
          <span className="eyebrow">
            <Flower size={17} />
            Our ingredients
          </span>
          <h2 id="garden-heading">
            What’s in your <em>cup?</em>
          </h2>
        </div>
        <div className="garden-layout">
          <div className="garden-image" style={{ backgroundColor: blend.tint }}>
            {botanicals.map((item, i) => (
              <img
                key={item.key}
                src={"/art/botanical-" + item.key + ".avif"}
                loading={i === wanted && wanted !== 0 ? "eager" : "lazy"}
                width="640"
                height="640"
                alt={i === index ? item.alt : ""}
                className={index === i ? "active-herb" : ""}
                onLoad={() => {
                  setLoaded((previous) => ({ ...previous, [i]: true }));
                  if (wanted === i) setIndex(i);
                }}
                onError={() => {
                  if (wanted === i) setWanted(index);
                }}
              />
            ))}
          </div>
          <div className="garden-info">
            <div
              className="herb-options"
              role="group"
              aria-label="Choose an ingredient"
            >
              {botanicals.map((item, i) => (
                <button
                  key={item.key}
                  onClick={() => {
                    setWanted(i);
                    if (loaded[i]) setIndex(i);
                  }}
                  aria-pressed={i === index}
                  aria-controls="herb-description"
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div id="herb-description" aria-live="polite" aria-atomic="true">
              <div className="herb-scene" key={herb.key}>
                <h3>{herb.title}</h3>
                <p>{herb.text}</p>
                <Link className="text-link" href={"/blends/" + blend.slug + "/"}>
                  Explore {blend.name}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
