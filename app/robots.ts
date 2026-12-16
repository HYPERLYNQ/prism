import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

/**
 * `app/robots.ts` — Next's built-in robots.txt convention.
 *
 * Every crawler may read every public page. The AI crawlers are also named one
 * by one: `*` already covers them, but an explicit entry states the intent
 * (this portfolio wants to be found by AI search) and survives any later
 * blanket rule. Only the form endpoint and the unlinked prototype are kept out.
 */

const PRIVATE_PATHS = ["/api/", "/proto"];

/** Crawlers behind AI search and assistants (OpenAI, Anthropic, Perplexity, Google, Apple, Meta, Amazon, DuckDuckGo, Common Crawl). */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "Amazonbot",
  "DuckAssistBot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: PRIVATE_PATHS },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
