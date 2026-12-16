import type { Metadata } from "next";
import Hero from "@/components/Hero";
import JsonLd from "@/components/JsonLd";
import Masthead from "@/components/nav/Masthead";
import { personSchema, websiteSchema } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/siteConfig";

/**
 * Home route — renders the WebGL `Hero` and emits the `Person` and `WebSite`
 * structured data that the rest of the site's schema points back to.
 */

export const metadata: Metadata = {
  ...pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: "/" }),
  // The full title as written: the root template would append the name twice.
  title: { absolute: SITE_TITLE },
};

export default function Home() {
  return (
    <>
      <JsonLd data={[personSchema(), websiteSchema()]} />
      {/* No `activeTab` — the home page is the wordmark's anchor, not a tab. */}
      <Masthead />
      <Hero />
    </>
  );
}
