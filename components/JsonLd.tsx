/**
 * Emits one or more schema.org objects as a JSON-LD script tag, readable by
 * search engines and AI crawlers without running JavaScript.
 *
 * `<` is escaped so no string in the data can close the script element early.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
