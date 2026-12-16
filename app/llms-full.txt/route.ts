import { getAllPostsMeta } from "@/lib/blog";
import { llmsFull } from "@/lib/llmsText";
import { PROJECTS } from "@/lib/projects";

/**
 * `/llms-full.txt` — every project's full write-up in one Markdown file, for
 * AI assistants that want the whole portfolio in a single request.
 * Prerendered at build time.
 */
export const dynamic = "force-static";

export async function GET() {
  return new Response(llmsFull(PROJECTS, await getAllPostsMeta()), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
