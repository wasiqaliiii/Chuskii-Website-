import products from "./products.json";
import { getVariant } from "./bag";

// Published invoice editions keep their original prices even after the shop changes.
type InvoiceEdition = [name: string, slug: string, size: number, price: number][];
const originalEdition: InvoiceEdition = [
  ["Refresh Hibiscus", "refresh-hibiscus", 6, 350],
  ["Refresh Hibiscus", "refresh-hibiscus", 14, 600],
  ["Pakhair Peshawar Qehwa", "pakhair-peshawar", 6, 300],
  ["Pakhair Peshawar Qehwa", "pakhair-peshawar", 14, 560],
  ["Pakhair Peshawar Qehwa", "pakhair-peshawar", 20, 700],
  ["Calm Chamomile", "calm-chamomile", 14, 600],
];
const currentEdition: InvoiceEdition = [
  [
    "Refresh Hibiscus",
    "refresh-hibiscus",
    6,
    350
  ],
  [
    "Refresh Hibiscus",
    "refresh-hibiscus",
    14,
    600
  ],
  [
    "Refresh Hibiscus",
    "refresh-hibiscus",
    20,
    860
  ],
  [
    "Pakhair Peshawar Qehwa",
    "pakhair-peshawar",
    6,
    350
  ],
  [
    "Pakhair Peshawar Qehwa",
    "pakhair-peshawar",
    14,
    600
  ],
  [
    "Pakhair Peshawar Qehwa",
    "pakhair-peshawar",
    20,
    860
  ],
  [
    "Calm Chamomile",
    "calm-chamomile",
    6,
    350
  ],
  [
    "Calm Chamomile",
    "calm-chamomile",
    14,
    600
  ],
  [
    "Calm Chamomile",
    "calm-chamomile",
    20,
    860
  ]
];
export function createInvoice(bag, customer) {
  const packs = bag.map(({ slug, size, qty }) => {
    const price = getVariant(slug, size).price;
    const index = currentEdition.findIndex(
      ([, s, n, p]) => s === slug && n === size && p === price,
    );
    if (index < 0) throw new Error("An invoice is unavailable for this pack.");
    return [index, qty];
  });
  const today = new Date(Date.now() + 5 * 3600_000).toISOString().slice(0, 10);
  const reference = Array.from(crypto.getRandomValues(new Uint8Array(8)), (n) =>
    n.toString(16).padStart(2, "0"),
  )
    .join("")
    .toUpperCase();
  return [3, today, reference, customer, packs];
}
export function readInvoice(hash) {
  if (!/^#[a-zA-Z0-9_-]{1,1600}$/.test(hash))
    throw new Error("Invalid invoice link");
  const bytes = Uint8Array.from(
    atob(hash.slice(1).replace(/-/g, "+").replace(/_/g, "/")),
    (c) => c.charCodeAt(0),
  );
  return invoiceDetails(
    JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)),
  );
}
export function invoiceDetails(record) {
  if (!Array.isArray(record) || record.length !== 5)
    throw new Error("Incomplete invoice");
  const [version, date, ref, customer, packs] = record;
  const edition = version === 1 ? originalEdition : currentEdition;
  if (
    (version !== 1 && version !== 2 && version !== 3) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !/^[0-9A-F]{16}$/.test(ref) ||
    typeof customer !== "string" ||
    !customer.trim() ||
    customer.length > 90 ||
    !Array.isArray(packs) ||
    !packs.length ||
    packs.length > edition.length
  )
    throw new Error("Invalid invoice");
  const parsedDate = new Date(date + "T12:00:00Z");
  if (
    !Number.isFinite(parsedDate.valueOf()) ||
    parsedDate.toISOString().slice(0, 10) !== date
  )
    throw new Error("Invalid invoice date");
  const seen = new Set();
  const lines = packs.map((pair) => {
    if (!Array.isArray(pair) || pair.length !== 2)
      throw new Error("Invalid item");
    const [key, qty] = pair;
    if (
      !Number.isInteger(key) ||
      !edition[key] ||
      seen.has(key) ||
      !Number.isInteger(qty) ||
      qty < 1 ||
      qty > 99
    )
      throw new Error("Invalid item");
    seen.add(key);
    const [name, slug, size, price] = edition[key];
    return {
      description: (version === 3 ? products.find(p => p.slug === slug).name : name + " tea") + " (" + size + " tea bags)",
      qty,
      price,
      total: price * qty,
    };
  });
  return {
    number: "CH-" + ref,
    date: parsedDate.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }),
    customer,
    lines,
    subtotal: lines.reduce((sum, item) => sum + item.total, 0),
  };
}
