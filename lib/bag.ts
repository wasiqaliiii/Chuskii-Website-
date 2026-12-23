import { money } from "./site";
import products from "./products.json";
import type { BagLine } from "./types";
export const maxQuantity = 99;
export function getVariant(slug: string, size: number) {
  const product = products.find((p) => p.slug === slug);
  const pack = product?.packs.find(([count]) => count === size);
  return pack ? { product, price: pack[1] } : null;
}
export function restoreBag(raw: unknown): BagLine[] {
  if (!Array.isArray(raw)) return [];
  const bag: BagLine[] = [];
  for (const row of raw) {
    if (
      !row ||
      !getVariant(row.slug, row.size) ||
      !Number.isInteger(row.qty) ||
      row.qty <= 0
    )
      continue;
    const found = bag.find(
      (line) => line.slug === row.slug && line.size === row.size,
    );
    if (found) found.qty = Math.min(maxQuantity, found.qty + row.qty);
    else
      bag.push({
        slug: row.slug,
        size: row.size,
        qty: Math.min(maxQuantity, row.qty),
      });
  }
  return bag;
}
export function bagSubtotal(rows: BagLine[]) {
  return rows.reduce(
    (total, row) => total + getVariant(row.slug, row.size).price * row.qty,
    0,
  );
}
export function orderText(rows, delivery, invoice) {
  const items = rows.map((row) => {
    const { product, price } = getVariant(row.slug, row.size);
    return `${row.qty} × ${product.name} — ${row.size} tea bags per pack @ ${money(price)} = ${money(price * row.qty)}`;
  });
  return [
    "Assalam o Alaikum, Chuskii! I’d like to place this order.",
    "",
    "ORDER ITEMS",
    ...items,
    "Tea subtotal: " + money(bagSubtotal(rows)),
    "",
    ...(invoice ? ["Invoice: " + invoice.number + ".pdf", ""] : []),
    "CONTACT & DELIVERY",
    "Name: " + delivery.name,
    "Phone: " + delivery.phone,
    ...(delivery.email ? ["Email: " + delivery.email] : []),
    "Address: " + delivery.address,
    "Area: " + delivery.area,
    "City: " + delivery.city,
    ...(delivery.landmark ? ["Landmark: " + delivery.landmark] : []),
    ...(delivery.notes ? ["Delivery notes: " + delivery.notes] : []),
    "",
    "Please confirm availability, delivery charges, final total and payment options.",
  ].join("\n");
}
export function whatsappOrderUrl(rows, delivery, invoice) {
  const configured =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+92 326 4517526";
  const phone = configured
    .trim()
    .replace(/[ ()-]/g, "")
    .replace(/^\+/, "");
  if (!/^[1-9]\d{7,14}$/.test(phone) || !rows.length) return null;
  const url = new URL("https://wa.me/" + phone);
  url.searchParams.set("text", orderText(rows, delivery, invoice));
  return url.href;
}
