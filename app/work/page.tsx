import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS, getProjectAccent } from "@/lib/projects";
import { accentVars } from "@/lib/accent";
import { breadcrumbSchema, workIndexSchema } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import JsonLd from "@/components/JsonLd";
import PageEnter from "@/components/project/PageEnter";
import Breadcrumb from "@/components/nav/Breadcrumb";
import Masthead from "@/components/nav/Masthead";

/**
 * Work index at `/work` — a list of every project linking to its case-study page.
 *
 * The top Masthead (Work tab active) is the nav across the whole site since the
 * tabbed-masthead refactor; the old ProjectTopbar / BottomStrip / MobileIndexSheet
 * trio is gone.
 */

export const metadata: Metadata = pageMetadata({
  title: "Work: AI systems, desktop apps, and websites",
  description: `${PROJECTS.length} projects I built solo: AI systems, desktop apps, a Shopify app, and websites. Each one ran, or still runs, for real.`,
  path: "/work",
});

export default function WorkIndex() {
  return (
    <div className="project-page">
      <JsonLd
        data={[
          workIndexSchema(PROJECTS),
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }]),
        ]}
      />
      <Masthead activeTab="work" />

      <main id="main">
      <PageEnter>
        <div className="project-page-wrap project-page-wrap-wide">
          <Breadcrumb trail={[{ label: "home", href: "/" }, { label: "work" }]} />

          <h1 className="work-index-title">Work</h1>
          <p className="work-index-tagline">
            AI systems, desktop apps, and websites. I built each one solo, and each one ran, or
            still runs, for real.
          </p>

          <ul className="work-index-list">
            {PROJECTS.map((project) => {
              const accent = getProjectAccent(project.slug);
              return (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="work-index-item"
                    style={accentVars(accent)}
                  >
                    <div className="work-index-item-top">
                      <span className="work-index-item-name">{project.name}</span>
                      <span className="work-index-item-year">{project.year}</span>
                    </div>
                    <p className="work-index-item-tag">{project.tagline}</p>
                    <p className="work-index-item-meta">{project.role}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </PageEnter>
      </main>

      <footer className="project-page-footer">
        Mike Vidal · Miami · open to remote + freelance
      </footer>
    </div>
  );
}
