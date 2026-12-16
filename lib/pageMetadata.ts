import type { Metadata } from "next";
import { OG_IMAGE_SIZE, OWNER_NAME, SITE_NAME, SITE_TITLE } from "./siteConfig";

/**
 * Per-page search and share tags.
 *
 * Next replaces `alternates`, `openGraph` and `twitter` wholesale when a page
 * sets them, and inherits the root layout's when it doesn't. That is how
 * `/work` ended up with the home page's canonical URL. Every route builds its
 * metadata here so each one names its own URL, title and description.
 */

type PageMetadataInput = {
  /** Page title without the site name; the root layout's template appends it. */
  title: string;
  description: string;
  /** Path from the site root, e.g. `/work/posted`. */
  path: string;
  /** `article` for case studies and posts. */
  type?: "website" | "article";
  /** Article dates and tags (blog posts). */
  article?: { publishedTime: string; modifiedTime: string; tags?: string[] };
  keywords?: string[];
};

/**
 * The site-wide share card. Index pages have no image file of their own, and a
 * page that sets `openGraph` stops inheriting the root one, so they name it
 * here. Case studies and posts generate theirs from an `opengraph-image` file,
 * which Next applies on its own, but only while `openGraph` has no `images`
 * key at all. Even `images: undefined` switches the file off, so the key is
 * left out for them.
 */
const SITE_SHARE_IMAGE = [{ url: "/opengraph-image", ...OG_IMAGE_SIZE, alt: SITE_TITLE }];

export function pageMetadata(input: PageMetadataInput): Metadata {
  const { title, description, path, type = "website", article, keywords } = input;
  const shareImage = type === "website" ? { images: SITE_SHARE_IMAGE } : {};
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
      types: { "application/rss+xml": "/feed.xml" },
    },
    openGraph: {
      type,
      locale: "en_US",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      ...shareImage,
      ...(type === "article" && { authors: [OWNER_NAME], ...article }),
    },
    twitter: { card: "summary_large_image", title, description, ...shareImage },
  };
}
