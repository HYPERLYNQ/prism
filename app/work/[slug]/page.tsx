import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getProject, getProjectAccent } from "@/lib/projects";
import { accentVars } from "@/lib/accent";
import { breadcrumbSchema, creativeWorkSchema } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import JsonLd from "@/components/JsonLd";
import ProjectAnimator from "@/components/project/ProjectAnimator";
import ProjectHeroBanner from "@/components/project/ProjectHeroBanner";
import ProjectDemo from "@/components/project/ProjectDemo";
import ProjectMeta from "@/components/project/ProjectMeta";
import ProjectPrevNext from "@/components/project/ProjectPrevNext";
import Breadcrumb from "@/components/nav/Breadcrumb";
import Masthead from "@/components/nav/Masthead";

/**
 * Project case-study page at `/work/[slug]`.
 *
 * Statically generated at build time for every project — `generateStaticParams`
 * yields one entry per project slug. Unknown slugs surface as 404.
 *
 * Composition (post tabbed-masthead refactor):
 *   • `Masthead` — site-wide top bar with the Work tab active and the project
 *                  name shown alongside the tab (replaces the old ProjectTopbar)
 *   • `ProjectAnimator` — wraps the body for scroll-reveal staggers
 *   • `ProjectHeroBanner` — coloured banner with title + 3-D mini canvas
 *   • Breadcrumb + optional `ProjectDemo` + `ProjectMeta` + `ProjectPrevNext`
 */

type RouteParams = { slug: string };

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<RouteParams> },
): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };

  // "posted: An AI community manager for agencies" — the name plus the
  // tagline's first sentence, so the search result says what the project is.
  const descriptor = project.tagline.split(". ")[0].replace(/\.$/, "");
  return pageMetadata({
    title: `${project.name}: ${descriptor}`,
    description: project.tagline,
    path: `/work/${project.slug}`,
    type: "article",
    keywords: project.stack,
  });
}

export default async function ProjectPage({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const project = getProject(slug);
  // `notFound()` throws — the explicit return convinces TypeScript that the rest
  // of this function only runs when `project` is defined.
  if (!project) return notFound();

  const accent = getProjectAccent(project.slug);


  return (
    <div
      className="project-page project-page-banner"
      // Page-level accent — read by every nested rule (progress bar, status
      // badge, section numbers, stack chips, CTA card). Single source of truth
      // for the project's brand colour on the page.
      style={accentVars(accent)}
    >
      <JsonLd
        data={[
          creativeWorkSchema(project),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: project.name, path: `/work/${project.slug}` },
          ]),
        ]}
      />
      <Masthead activeTab="work" activeProject={project.slug} />

      <main id="main">
      <ProjectAnimator routeKey={project.slug}>
        <ProjectHeroBanner project={project} accent={accent} />

        <div className="project-page-wrap">
          <Breadcrumb
            trail={[{ label: "home", href: "/" }, { label: "work", href: "/work" }, { label: project.slug }]}
          />

          {/* Demo embed — highest-leverage proof for in-build/private projects.
              Renders nothing until a `demo` field lands on the project. */}
          <ProjectDemo demo={project.demo} accent={accent} />

          <ProjectMeta project={project} accent={accent} />

          <ProjectPrevNext currentSlug={project.slug} />
        </div>
      </ProjectAnimator>
      </main>

      <footer className="project-page-footer">
        Mike Vidal · Miami · open to remote + freelance
      </footer>
    </div>
  );
}
