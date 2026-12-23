import { writeFileSync } from "node:fs";
import products from "../lib/products.json" with { type: "json" };
const site = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
    "https://chuskii-tea-atelier.shapedoasis.chatgpt.site",
).origin;
const routes = [
  "/",
  "/blends/",
  "/story/",
  "/events/",
  "/corporate-gifting/",
  "/beyond-the-brew/",
  ...products.map(p => "/beyond-the-brew/"+p.slug+"/"),
  "/brew-guide/",
  ...products.map((p) => "/blends/" + p.slug + "/"),
];
writeFileSync(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    routes.map((r) => "<url><loc>" + site + r + "</loc></url>").join("") +
    "</urlset>\n",
);
writeFileSync(
  "public/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + site + "/sitemap.xml\n",
);
