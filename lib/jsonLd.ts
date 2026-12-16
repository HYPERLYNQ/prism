/**
 * JSON-LD structured-data builders (schema.org).
 *
 * One `Person` node, identified by `PERSON_ID`, is the hub: the site, every
 * project and every post point back to it, so a search engine or an AI
 * assistant can tie all of the work to one author.
 *
 * Each builder returns a plain object; pages render them with `<JsonLd>`.
 * Every value comes from `siteConfig`, `projects` or post metadata. Nothing
 * here states a fact the visible pages don't.
 */

import type { Project } from "./projects";
import type { PostMeta } from "./blog";
import {
  OWNER_BIO,
  OWNER_EDUCATION,
  OWNER_EMAIL,
  OWNER_GITHUB,
  OWNER_NAME,
  OWNER_PLACE,
  OWNER_ROLE,
  OWNER_TOPICS,
  SITE_NAME,
  SITE_URL,
} from "./siteConfig";

const CONTEXT = "https://schema.org";
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Reference to the `Person` node, for `author` / `creator` fields. */
const personRef = { "@type": "Person", "@id": PERSON_ID, name: OWNER_NAME, url: SITE_URL } as const;

/** `Person` — the site owner. https://schema.org/Person */
export function personSchema() {
  return {
    "@context": CONTEXT,
    "@type": "Person",
    "@id": PERSON_ID,
    name: OWNER_NAME,
    url: SITE_URL,
    jobTitle: OWNER_ROLE,
    description: OWNER_BIO,
    email: `mailto:${OWNER_EMAIL}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: OWNER_PLACE.locality,
      addressRegion: OWNER_PLACE.region,
      addressCountry: OWNER_PLACE.country,
    },
    knowsAbout: OWNER_TOPICS,
    alumniOf: OWNER_EDUCATION.map((name) => ({ "@type": "EducationalOrganization", name })),
    // Profiles that corroborate identity. Add LinkedIn here once the URL is confirmed.
    sameAs: [OWNER_GITHUB],
  };
}

/** `WebSite` — the portfolio as a whole. https://schema.org/WebSite */
export function websiteSchema() {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: OWNER_BIO,
    inLanguage: "en",
    author: personRef,
  };
}

/** `ProfilePage` — the resume, about the `Person`. https://schema.org/ProfilePage */
export function profilePageSchema(path: string) {
  return {
    "@context": CONTEXT,
    "@type": "ProfilePage",
    url: `${SITE_URL}${path}`,
    name: `${OWNER_NAME}, ${OWNER_ROLE}`,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}

/** `BreadcrumbList` — the trail to a page, home first. https://schema.org/BreadcrumbList */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: step.name,
      item: `${SITE_URL}${step.path}`,
    })),
  };
}

/** `CollectionPage` — the work index, listing every project in order. */
export function workIndexSchema(projects: Project[]) {
  return {
    "@context": CONTEXT,
    "@type": "CollectionPage",
    url: `${SITE_URL}/work`,
    name: `Work by ${OWNER_NAME}`,
    isPartOf: { "@id": WEBSITE_ID },
    author: personRef,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: project.name,
        description: project.tagline,
        url: `${SITE_URL}/work/${project.slug}`,
      })),
    },
  };
}

/** `CreativeWork` — one project case study. https://schema.org/CreativeWork */
export function creativeWorkSchema(project: Project) {
  const url = `${SITE_URL}/work/${project.slug}`;
  const firstImage = project.demo?.kind === "gallery" ? project.demo.images[0]?.src : undefined;
  return {
    "@context": CONTEXT,
    "@type": "CreativeWork",
    name: project.name,
    headline: project.tagline,
    abstract: project.lede,
    description: project.summary,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@id": WEBSITE_ID },
    // `project.year` is a human range like "2025–26"; schema.org wants an ISO
    // date, so emit the first four-digit year.
    dateCreated: project.year.match(/\d{4}/)?.[0] ?? project.year,
    creativeWorkStatus: project.status,
    image: firstImage ? `${SITE_URL}${firstImage}` : undefined,
    // The live product or public repo, when there is one.
    sameAs: project.link?.href,
    author: personRef,
    creator: personRef,
    keywords: project.stack.join(", "),
    inLanguage: "en",
  };
}

/** `Blog` — the writing index, listing every post newest first. */
export function blogIndexSchema(posts: { slug: string; meta: PostMeta }[]) {
  return {
    "@context": CONTEXT,
    "@type": "Blog",
    url: `${SITE_URL}/blog`,
    name: `Writing by ${OWNER_NAME}`,
    isPartOf: { "@id": WEBSITE_ID },
    author: personRef,
    blogPost: posts.map(({ slug, meta }) => ({
      "@type": "BlogPosting",
      headline: meta.title,
      url: `${SITE_URL}/blog/${slug}`,
      datePublished: meta.date,
    })),
  };
}

/** `BlogPosting` — one post. https://schema.org/BlogPosting */
export function blogPostingSchema(meta: PostMeta, slug: string) {
  const url = `${SITE_URL}/blog/${slug}`;
  return {
    "@context": CONTEXT,
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.description,
    url,
    datePublished: meta.date,
    dateModified: meta.updated ?? meta.date,
    keywords: meta.tags?.join(", "),
    image: `${SITE_URL}${meta.hero ?? `/blog/${slug}/opengraph-image`}`,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    author: personRef,
    publisher: personRef,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}
