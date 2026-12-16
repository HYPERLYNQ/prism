import { Fragment } from "react";
import Link from "next/link";

/**
 * The "home / work / posted" trail above a page's content. Rendered as a
 * labelled nav landmark with the current page marked, so screen readers
 * announce it as a breadcrumb instead of loose text.
 */

/** One step in the trail. The last step is the current page and takes no `href`. */
export type Crumb = { label: string; href?: string };

export default function Breadcrumb({ trail }: { trail: Crumb[] }) {
  return (
    <nav className="project-page-crumb" aria-label="Breadcrumb">
      {trail.map((crumb, i) => (
        <Fragment key={crumb.label}>
          {i > 0 && <span aria-hidden="true">&nbsp;/&nbsp;</span>}
          {crumb.href ? (
            <Link href={crumb.href}>{crumb.label}</Link>
          ) : (
            <span aria-current="page">{crumb.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
