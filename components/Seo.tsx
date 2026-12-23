import Head from "next/head";
import { origin } from "../lib/site";
export default function Seo({
  title,
  description,
  path = "/",
  image = "/art/hero-kettle.webp",
  schema,
}: {title: string; description: string; path?: string; image?: string; schema?: Record<string, unknown>}) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={origin + path} />
      <meta property="og:site_name" content="Chuskii" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={origin + path} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={origin + image} />
      <meta name="twitter:card" content="summary_large_image" />
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </Head>
  );
}
