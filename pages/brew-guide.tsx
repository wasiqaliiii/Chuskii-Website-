import { useState, useEffect, useRef } from "react";
import Seo from "../components/Seo";
import { Flower, Icon } from "../components/Ornaments";
const faqs = [
  [
    "What is qehwa?",
    "A tea tradition enjoyed in Pakistan and across the region, often as a welcome for guests. Pakhair Peshawar is inspired by Peshawari qehwa.",
  ],
  [
    "Do I add milk?",
    "Brew these blends with hot water. They are made to be enjoyed without milk.",
  ],
  [
    "Can I drink Refresh over ice?",
    "Yes. Steep as usual, let the tea cool and pour it over ice.",
  ],
  [
    "What are the bags and pouches made of?",
    "The tea bags are wood-pulp based. Each blend comes in a kraft zipper pouch. Keep it zipped and store it somewhere cool and dry.",
  ],
  [
    "Where do you deliver?",
    "We deliver nationwide across Pakistan. Confirm your delivery charges and payment options when ordering.",
  ],
];
export default function Brew() {
  const [left, setLeft] = useState(240),
    [running, setRunning] = useState(false);
  const end = useRef(0);
  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((end.current - Date.now()) / 1000));
      setLeft(seconds);
      if (!seconds) setRunning(false);
    };
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [running]);
  function toggle() {
    if (running) {
      setRunning(false);
      return;
    }
    const seconds = left || 240;
    setLeft(seconds);
    end.current = Date.now() + seconds * 1000;
    setRunning(true);
  }
  return (
    <>
      <Seo
        path="/brew-guide/"
        title="Four-Minute Tea Brewing Guide | Chuskii"
        description="How to brew Chuskii qehwa and herbal tea bags. Pick your blend, add hot water, and time a four-minute steep using the brew timer."
      />
      <div className="shell editorial">
        <div className="eyebrow">
          <Flower size={19} color="#a44830" />
          Brew guide
        </div>
        <h1>
          Four minutes.
          <br />
          <em>That’s all it takes.</em>
        </h1>
        <div className="brew-grid">
          <ol className="steps">
            {[
              ["Pick your blend.", "Choose the one that fits your moment."],
              [
                "Drop it in and pour.",
                "One tea bag, one cup. Pour 200 ml of hot water over the tea bag.",
              ],
              [
                "Wait four minutes.",
                "Let it steep and watch the colour come in.",
              ],
              ["Take a Chuskii.", "Lift out the bag. The first sip is yours."],
            ].map(([t, d]) => (
              <li key={t}>
                <h2>{t}</h2>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          <div className="timer">
            <Icon type="clock" size={32} />
            <p className="eyebrow">Steep timer</p>
            <strong role="timer" aria-label="Steep time remaining">
              {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
            </strong>
            <div>
              <button className="cta" onClick={toggle}>
                {running
                  ? "Pause"
                  : left === 240
                    ? "Start timer"
                    : left
                      ? "Resume"
                      : "Brew again"}
              </button>
              {left < 240 && (
                <button
                  className="text-link"
                  onClick={() => {
                    setRunning(false);
                    setLeft(240);
                  }}
                >
                  Reset
                </button>
              )}
            </div>
            <span role="status">
              {left === 0
                ? "Your tea is ready. Lift out the bag and enjoy."
                : ""}
            </span>
          </div>
        </div>
        <section id="faq" className="faq">
          <h2>
            Tea questions, <em>answered.</em>
          </h2>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </div>
    </>
  );
}
