export const origin = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://chuskii-tea-atelier.shapedoasis.chatgpt.site"
).replace(/\/$/, "");
export const money = (value) => "PKR " + value.toLocaleString("en-PK");
