import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
const green = rgb(0.11, 0.27, 0.21);
const ink = rgb(0.15, 0.16, 0.14);
let stock;
function letterhead() {
  if (!stock)
    stock = fetch("/invoices/letterhead-v1.pdf")
      .then((r) => {
        if (!r.ok) throw new Error("Invoice stationery unavailable");
        return r.arrayBuffer();
      })
      .catch((e) => {
        stock = null;
        throw e;
      });
  return stock;
}
// Use native browser text shaping for customer-supplied Urdu or mixed-script text.
async function put(
  doc,
  page,
  value,
  x,
  top,
  maxWidth,
  font,
  size = 10,
  align = "left",
) {
  const text = String(value)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim();
  if (!text) return;
  let width;
  try {
    width = font.widthOfTextAtSize(text, size);
  } catch {}
  if (width !== undefined) {
    const actualSize = Math.min(size, (size * maxWidth) / Math.max(1, width));
    const w = font.widthOfTextAtSize(text, actualSize);
    page.drawText(text, {
      x:
        x +
        (align === "center"
          ? (maxWidth - w) / 2
          : align === "right"
            ? maxWidth - w
            : 0),
      y: page.getHeight() - top,
      size: actualSize,
      font,
      color: ink,
    });
    return;
  }
  const canvas = document.createElement("canvas"),
    ctx = canvas.getContext("2d");
  const ratio = 3;
  canvas.width = Math.ceil(maxWidth * ratio);
  canvas.height = Math.ceil(size * 2 * ratio);
  ctx.scale(ratio, ratio);
  ctx.font = size + "px sans-serif";
  const widthPx = ctx.measureText(text).width;
  ctx.font =
    Math.min(size, (size * maxWidth) / Math.max(1, widthPx)) + "px sans-serif";
  ctx.textAlign = "left";
  ctx.direction = /^[\s\u0600-\u06ff]*[\u0600-\u06ff]/.test(text)
    ? "rtl"
    : "ltr";
  ctx.fillStyle = "#26312a";
  ctx.fillText(text, 0, size * 1.35);
  const png = await doc.embedPng(canvas.toDataURL("image/png"));
  page.drawImage(png, {
    x,
    y: page.getHeight() - top - size * 0.65,
    width: maxWidth,
    height: size * 2,
  });
}
function linesOf(value, limit) {
  const lines = [];
  let current = "";
  for (const word of String(value).trim().split(/\s+/)) {
    if ((current + " " + word).trim().length > limit && current) {
      lines.push(current);
      current = "";
    }
    if (word.length > limit) {
      for (let i = 0; i < word.length; i += limit)
        lines.push(word.slice(i, i + limit));
    } else current = (current + " " + word).trim();
  }
  if (current) lines.push(current);
  return lines;
}
export async function fillPdf(bytes, invoice, delivery) {
  const doc = await PDFDocument.load(bytes);
  const firstPage = doc.getPages()[0];
  const pages = [firstPage];
  if (invoice.lines.length > 6) pages.push(doc.addPage((await doc.copyPages(doc, [0]))[0]));
  const regular = await doc.embedFont(StandardFonts.Helvetica),
    bold = await doc.embedFont(StandardFonts.HelveticaBold);
  doc.setTitle("Chuskii invoice " + invoice.number);
  doc.setAuthor("Chuskii");
  for (const [pageIndex, page] of pages.entries()) {
  await put(doc, page, "Bill to", 36, 280, 204, bold, 9);
  for (const [i, name] of linesOf(invoice.customer, 43).entries())
    await put(doc, page, name, 36, 293 + i * 12, 248, regular, 10);
  await put(
    doc,
    page,
    "Invoice " + invoice.number,
    310,
    283,
    238,
    bold,
    10,
    "right",
  );
  await put(doc, page, invoice.date, 310, 298, 238, regular, 10, "right");
  for (const [i, item] of invoice.lines.slice(pageIndex * 6, pageIndex * 6 + 6).entries()) {
    const y = 397 + i * 32.8;
    const values = [
      [pageIndex * 6 + i + 1, 40, 74],
      [item.description, 119, 177],
      [item.qty, 299, 73],
      [item.price.toLocaleString("en-PK"), 375, 85],
      [item.total.toLocaleString("en-PK"), 463, 75],
    ];
    for (const [value, x, width] of values)
      await put(doc, page, value, x, y, width, regular, 10, "center");
  }
  await put(
    doc,
    page,
    pageIndex === pages.length - 1 ? invoice.subtotal.toLocaleString("en-PK") : "Continued",
    463,
    596,
    75,
    bold,
    11,
    "center",
  );
  }
  const page = firstPage;
  if (delivery) {
    const slip = doc.addPage([page.getWidth(), page.getHeight()]);
    slip.drawText("CHUSKII", {
      x: 45,
      y: 780,
      size: 24,
      font: bold,
      color: green,
    });
    slip.drawText("Order and delivery details", {
      x: 45,
      y: 740,
      size: 18,
      font: bold,
      color: green,
    });
    await put(
      doc,
      slip,
      invoice.number + "  |  " + invoice.date,
      45,
      126,
      505,
      regular,
    );
    let top = 168;
    const fields = [
      ["Customer", delivery.name],
      ["Phone", delivery.phone],
      ["Email", delivery.email],
      ["Address", delivery.address],
      ["Area / neighbourhood", delivery.area],
      ["City", delivery.city],
      ["Nearby landmark", delivery.landmark],
      ["Delivery notes", delivery.notes],
    ];
    for (const [label, value] of fields.filter(([, v]) => v)) {
      await put(doc, slip, label, 45, top, 505, bold);
      top += 16;
      for (const line of linesOf(value, 70)) {
        await put(doc, slip, line, 45, top, 505, regular, 11);
        top += 16;
      }
      top += 10;
    }
    await put(
      doc,
      slip,
      "Tea subtotal: PKR " + invoice.subtotal.toLocaleString("en-PK"),
      45,
      top + 12,
      505,
      bold,
      12,
    );
    await put(
      doc,
      slip,
      "Delivery charges and payment are confirmed by Chuskii on WhatsApp.",
      45,
      top + 32,
      505,
      regular,
    );
  }
  return doc.save();
}
export async function makePdf(invoice, delivery) {
  const bytes = await fillPdf(await letterhead(), invoice, delivery);
  return new File([new Uint8Array(bytes).buffer], invoice.number + ".pdf", {
    type: "application/pdf",
  });
}
export function savePdf(file) {
  const url = URL.createObjectURL(file),
    a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
