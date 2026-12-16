import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPost, getPostSlugs } from "@/lib/blog";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/jsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import JsonLd from "@/components/JsonLd";
import PageEnter from "@/components/project/PageEnter";
import Breadcrumb from "@/components/nav/Breadcrumb";
import Masthead from "@/components/nav/Masthead";

/**
 * Blog post at `/blog/[slug]` — statically generated from the MDX in
 * `content/blog`. Emits per-post metadata (title, description, canonical,
 * article OpenGraph) and `BlogPosting` JSON-LD for SEO.
 */

type RouteParams = { slug: string };

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<RouteParams> },
): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Not found" };

  const { meta } = post;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/blog/${slug}`,
    type: "article",
    article: { publishedTime: meta.date, modifiedTime: meta.updated ?? meta.date, tags: meta.tags },
    keywords: meta.tags,
  });
}

const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric" }).format(
    new Date(`${iso}T00:00:00`),
  );

export default async function BlogPost({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return notFound();

  const { meta, Content } = post;

  return (
    <div className="project-page">
      <JsonLd
        data={[
          blogPostingSchema(meta, slug),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Writing", path: "/blog" },
            { name: meta.title, path: `/blog/${slug}` },
          ]),
        ]}
      />
      <Masthead activeTab="writing" />

      <main id="main">
      <PageEnter>
        <article className="project-page-wrap">
          <Breadcrumb
            trail={[{ label: "home", href: "/" }, { label: "writing", href: "/blog" }, { label: slug }]}
          />

          <header className="blog-post-head">
            <h1 className="blog-post-title">{meta.title}</h1>
            <div className="blog-post-meta">
              <time dateTime={meta.date}>{fmtDate(meta.date)}</time>
              {meta.tags && meta.tags.length > 0 && (
                <span className="blog-post-tags">{meta.tags.join(" · ")}</span>
              )}
            </div>
          </header>

          {meta.hero && (
            <figure className="blog-hero">
              <Image
                src={meta.hero}
                alt=""
                width={1600}
                height={900}
                priority
                sizes="(max-width: 760px) 100vw, 720px"
              />
            </figure>
          )}

          <div className="blog-prose">
            <Content />
          </div>
        </article>
      </PageEnter>
      </main>

      <footer className="project-page-footer">Mike Vidal · Miami · open to remote + freelance</footer>
    </div>
  );
}
