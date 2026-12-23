import Seo from "../components/Seo";
const events = [
 ["January 2026","Science Fest","Our first stall, with more than 90 teas sold."],
 ["Spring 2026","Biotechnology FYP Project Display"],
 ["30 April 2026","Lahore Chamber of Commerce & Industry (LCCI) Product Display"],
 ["6 May 2026","M.A. Raoof Innovation Startup Expo","University of Lahore"],
 ["9–10 May 2026","Agri Asia"],
 ["August 2026","QIMAM Fellowship","Karachi"],
 ["September 2026","International Festival of Youth (IFY-2026)","Russia"],
 ["October 2026","Takhleeq Pop-up"],["December 2026","Takhleeq Pop-up"],["December 2026","BST Networking Event"]
];
export default function Events(){return <><Seo title="Where Chuskii Has Been | Pop-ups and Events" path="/events/" description="From our first university stall to IFY in Russia, explore the ten events that helped shape Chuskii."/><article className="shell journal"><header className="gift-feature"><div><span className="eyebrow">Where Chuskii has been</span><h1>Pop-ups and events so far</h1></div><img src="/art/stall.webp" alt="Chuskii tea stall with sample cups and pouches"/></header><ol className="event-list">{events.map(([date,name,detail])=><li key={date+name}><span>{date}</span><div><h2>{name}</h2>{detail&&<p>{detail}</p>}</div></li>)}</ol><p>At every one, we let people try the tea first and asked what they thought. That’s how the blends got better.</p></article></>}
