import JSZip from "jszip";

const mime =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const xmlValue = (value) =>
  String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const format = (n) => n.toLocaleString("en-PK");
export async function fillLetterhead(bytes, invoice) {
  const zip = await JSZip.loadAsync(bytes);
  const path = "word/document.xml";
  const source = await zip.file(path).async("string");
  const fields = {
    CUSTOMER: invoice.customer,
    NUMBER: invoice.number,
    DATE: invoice.date,
    SUBTOTAL: format(invoice.subtotal),
  };
  const replaceFields = (xml, values) =>
    xml.replace(/\{\{([A-Z]+)\}\}/g, (token, key) =>
      Object.hasOwn(values, key) ? xmlValue(values[key]) : token,
    );
  const document = source.replace(/<w:tr(?=[ >])[\s\S]*?<\/w:tr>/g, (row) => {
    if (!row.includes("{{SERIAL}}")) return replaceFields(row, fields);
    return invoice.lines
      .map((line, i) =>
        replaceFields(row, {
          SERIAL: i + 1,
          DESCRIPTION: line.description,
          QTY: line.qty,
          PRICE: format(line.price),
          TOTAL: format(line.total),
        }),
      )
      .join("");
  });
  zip.file(path, document);
  return zip.generateAsync({
    type: "blob",
    mimeType: mime,
    compression: "DEFLATE",
  });
}
let template;
export async function makeInvoiceFile(invoice) {
  if (!template)
    template = fetch("/invoices/chuskii-letterhead-v1.docx")
      .then((response) => {
        if (!response.ok) throw new Error("Letterhead unavailable");
        return response.arrayBuffer();
      })
      .catch((error) => {
        template = undefined;
        throw error;
      });
  const blob = await fillLetterhead(await template, invoice);
  return new File([blob], invoice.number + ".docx", { type: mime });
}
export function downloadInvoice(file) {
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}
