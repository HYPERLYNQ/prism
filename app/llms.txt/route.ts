import { getAllPostsMeta } from "@/lib/blog";
import { llmsIndex } from "@/lib/llmsText";
import { PROJECTS } from "@/lib/projects";

/**
 * `/llms.txt` — a short Markdown index of the site for AI assistants.
 * Prerendered at build time from the project and post data.
 */
export const dynamic = "force-static";

export async function GET() {
  return new Response(llmsIndex(PROJECTS, await getAllPostsMeta()), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
