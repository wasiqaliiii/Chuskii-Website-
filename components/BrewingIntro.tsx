// The dialog is part of the initial HTML so brewing starts before React hydrates.
const startIntro = `(() => {
  const dialog = document.getElementById('brewing-intro');
  if (!dialog || typeof dialog.showModal !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const key = 'chuskii-brewing-intro-v1';
  try { if (sessionStorage.getItem(key)) return; } catch {}
  const finish = () => { if (dialog.open) dialog.close(); };
  dialog.showModal();
  try { sessionStorage.setItem(key, '1'); } catch {}
  const timeout = setTimeout(finish, 5000);
  dialog.querySelector('button').addEventListener('click', finish, { once: true });
  dialog.addEventListener('close', () => clearTimeout(timeout), { once: true });
  window.addEventListener('pagehide', finish, { once: true });
})();`;

export default function BrewingIntro() {
  return <>
    <dialog id="brewing-intro" aria-label="Brewing your Chuskii">
      <div className="brew-stage">
        <svg viewBox="0 0 320 260" width="320" height="260" aria-hidden="true">
          <defs>
            <clipPath id="brew-glass"><path d="M75 117h166l-13 79q-4 24-29 24h-82q-25 0-29-24Z"/></clipPath>
            <linearGradient id="brew-water" x2="0" y2="1"><stop stopColor="#eec46b"/><stop offset="1" stopColor="#ae5524"/></linearGradient>
            <radialGradient id="brew-infusion"><stop stopColor="#a63729"/><stop offset="1" stopColor="#b74b24" stopOpacity="0"/></radialGradient>
          </defs>
          <ellipse cx="160" cy="230" rx="104" ry="7" fill="#264f40" opacity=".1"/>
          <path d="M240 130c49-16 53 47-8 54" fill="none" stroke="#49695b" strokeWidth="6"/>
          <path d="M75 117h166l-13 79q-4 24-29 24h-82q-25 0-29-24Z" fill="#fff9e8"/>
          <g clipPath="url(#brew-glass)">
            <g className="brew-fill"><path d="M63 142q39-8 86 0t106-2v99H63Z" fill="url(#brew-water)"/>
              <ellipse className="brew-bloom" cx="158" cy="176" rx="92" ry="55" fill="url(#brew-infusion)"/></g>
          </g>
          <path className="brew-stream" d="M62 48q49 3 63 92" fill="none" stroke="#dfb866" strokeWidth="5" strokeLinecap="round"/>
          <g className="brew-sachet" stroke="#695c41" strokeWidth="2">
            <path d="M178 62q-2 26-12 70" fill="none"/><path d="m154 135 8-6 15 4 3 7-5 26-27-5Z" fill="#e5cf92"/>
            <path d="m154 145 21 4m-22 3 20 4" opacity=".45"/>
            <path d="m171 57 9-3 8 10-9 8-9-9Z" fill="#ae492e" stroke="none"/>
          </g>
          <path d="M75 117h166l-13 79q-4 24-29 24h-82q-25 0-29-24Z" fill="none" stroke="#49695b" strokeWidth="4"/>
          <path d="M85 126l10 60" stroke="white" opacity=".7" strokeWidth="4" strokeLinecap="round"/>
          <g className="brew-steam" fill="none" stroke="#638675" strokeWidth="3" strokeLinecap="round">
            <path d="M119 107q-14-13-3-26t-1-23"/><path d="M147 102q-9-12 1-24t-2-21"/>
          </g>
        </svg>
        <div className="brew-wordmark">Chuskii.</div>
      </div>
      <button type="button" className="brew-skip">Skip intro</button>
    </dialog>
    <script dangerouslySetInnerHTML={{__html:startIntro}}/>
  </>;
}
