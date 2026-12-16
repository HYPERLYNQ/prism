import type { Project } from "./projects";
import type { PostMeta } from "./blog";
import {
  OWNER_BIO,
  OWNER_EMAIL,
  OWNER_GITHUB,
  OWNER_NAME,
  OWNER_ROLE,
  SITE_URL,
} from "./siteConfig";

/**
 * Plain-Markdown summaries of the site for AI assistants (the llms.txt
 * convention, https://llmstxt.org): `/llms.txt` is a short index with links,
 * `/llms-full.txt` carries every project's full write-up in one file.
 *
 * Built from the same data as the pages, so the two can't drift apart.
 */

type Post = { slug: string; meta: PostMeta };

const projectUrl = (project: Project) => `${SITE_URL}/work/${project.slug}`;

/** Name, one-paragraph summary and contact lines shared by both files. */
function header(): string[] {
  return [
    `# ${OWNER_NAME}`,
    "",
    `> ${OWNER_BIO}`,
    "",
    `- Role: ${OWNER_ROLE}`,
    `- Site: ${SITE_URL}`,
    `- Email: ${OWNER_EMAIL}`,
    `- GitHub: ${OWNER_GITHUB}`,
    "",
  ];
}

/** `/llms.txt` — who this is, then one linked line per project and post. */
export function llmsIndex(projects: Project[], posts: Post[]): string {
  return [
    ...header(),
    "## Work",
    "",
    ...projects.map((project) => {
      const facts = [project.year, project.status].filter(Boolean).join(", ");
      return `- [${project.name}](${projectUrl(project)}): ${project.tagline} (${facts})`;
    }),
    "",
    "## Writing",
    "",
    ...posts.map(({ slug, meta }) => `- [${meta.title}](${SITE_URL}/blog/${slug}): ${meta.description}`),
    "",
    "## More",
    "",
    `- [Resume](${SITE_URL}/resume): the same work in resume form, with education and skills`,
    `- [Every project in full](${SITE_URL}/llms-full.txt): overviews, highlights and stacks in one file`,
    `- [RSS feed](${SITE_URL}/feed.xml): new posts`,
    "",
  ].join("\n");
}

/** One project's full write-up as a Markdown section. */
function projectSection(project: Project): string[] {
  const facts = [
    `- URL: ${projectUrl(project)}`,
    `- Year: ${project.year}`,
    `- Role: ${project.role}`,
    project.status && `- Status: ${project.status}`,
    project.visibility && `- Code: ${project.visibility === "open-source" ? "open source" : "private"}`,
    project.link && `- ${project.link.label}: ${project.link.href}`,
  ].filter((line): line is string => Boolean(line));

  return [
    `## ${project.name}`,
    "",
    project.tagline,
    "",
    ...facts,
    "",
    ...(project.lede ? [project.lede, ""] : []),
    project.summary,
    "",
    "Highlights:",
    "",
    ...project.highlights.map((highlight) => `- ${highlight}`),
    "",
    `Stack: ${project.stack.join(", ")}`,
    "",
  ];
}

/** `/llms-full.txt` — the header plus every project's full write-up and the post list. */
export function llmsFull(projects: Project[], posts: Post[]): string {
  return [
    ...header(),
    ...projects.flatMap(projectSection),
    "## Writing",
    "",
    ...posts.map(({ slug, meta }) => `- [${meta.title}](${SITE_URL}/blog/${slug}) (${meta.date}): ${meta.description}`),
    "",
  ].join("\n");
}
