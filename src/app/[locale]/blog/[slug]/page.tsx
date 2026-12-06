import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { siteDict } from "@/content/site";
import { bt } from "@/content/detail-types";
import { blogPosts, getBlogPost, getOtherPosts } from "@/content/blog-posts";
import { BlogArticleBody } from "@/components/BlogArticleBody";
import { Footer } from "@/components/layout/Footer";
import { breadcrumbJsonLd, blogPostingJsonLd, safeJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

type SlugParams = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => blogPosts.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: SlugParams): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = locale as Locale;
  const post = getBlogPost(slug);
  if (!post) return {};
  const title = bt(post.title, loc);
  const description = bt(post.lead, loc);
  const path = loc === "uk" ? `/uk/blog/${slug}` : `/blog/${slug}`;
  return buildPageMetadata({ path, title, description, type: "article", entity: { type: "blog", id: slug } });
}

const arrowIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" width="16" height="16">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export default async function BlogArticlePage({ params }: SlugParams) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const post = getBlogPost(slug);
  if (!post) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;
  const related = getOtherPosts(slug);
  const readMore = t(siteDict, loc, "blog_read_more");
  const path = `/blog/${slug}`;
  const jsonLd = [
    breadcrumbJsonLd(
      [
        { name: t(siteDict, loc, "bc_home"), path: "/" },
        { name: t(siteDict, loc, "nav_blog"), path: "/blog" },
        { name: bt(post.title, loc), path },
      ],
      loc,
    ),
    blogPostingJsonLd({
      title: bt(post.title, loc),
      description: bt(post.lead, loc),
      path,
      locale: loc,
      datePublished: new Date(bt(post.date, "en")).toISOString(),
      // Matches the visible author-box below exactly (t(siteDict, loc,
      // "footer_who_name")) — see blogPostingJsonLd's own comment on why.
      authorName: t(siteDict, loc, "footer_who_name"),
    }),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <section className="article-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{t(siteDict, loc, "bc_home")}</Link> / <Link href="/blog">{t(siteDict, loc, "nav_blog")}</Link> /{" "}
            <span>{bt(post.title, loc)}</span>
          </div>
          <div className="meta-row">
            <span className="cat">{bt(post.category, loc)}</span>
            <span className="m">{bt(post.date, loc)}</span>
            <span className="m">{bt(post.readTime, loc)}</span>
          </div>
          <h1>{bt(post.title, loc)}</h1>
          <p className="lead">{bt(post.lead, loc)}</p>
        </div>
      </section>

      <section>
        <div className="wrap article-layout">
          <div>
            <div className="article-body">
              <BlogArticleBody sections={post.sections} locale={loc} />
            </div>

            <div className="author-box">
              <div className="ava">
                {/* eslint-disable-next-line @next/next/no-img-element -- no next/image config in this project; a single small avatar doesn't need it */}
                <img src="/images/founder.jpg" alt="" width={52} height={52} />
              </div>
              <div>
                <div className="n">{t(siteDict, loc, "footer_who_name")}</div>
                <div className="r">{t(siteDict, loc, "footer_who_role")}</div>
              </div>
            </div>
          </div>

          <aside className="article-toc">
            <div className="side-card">
              <h3>{t(siteDict, loc, "toc_title")}</h3>
              <nav>
                {post.sections.map((section) => (
                  <a href={`#${section.id}`} key={section.id}>
                    {bt(section.heading, loc)}
                  </a>
                ))}
              </nav>
              <Link href="/contact" className="btn-cta btn-solid" style={{ marginTop: 18 }}>
                <span>{t(siteDict, loc, "article_cta")}</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="related">
        <div className="wrap">
          <h2>{t(siteDict, loc, "related_posts")}</h2>
          <div className="post-grid" style={{ margin: 0 }}>
            {related.map((r) => {
              const idx = blogPosts.findIndex((p) => p.slug === r.slug);
              return (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="post-card">
                  <div className="post-cover">
                    <span className="big-idx">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="cat">{bt(r.category, loc)}</span>
                  </div>
                  <div className="post-body">
                    <div className="post-meta">
                      <span>{bt(r.date, loc)}</span>
                      <span>{bt(r.readTime, loc)}</span>
                    </div>
                    <h3>{bt(r.title, loc)}</h3>
                    <p>{bt(r.lead, loc)}</p>
                    <span className="go">
                      <span>{readMore}</span>
                      {arrowIcon}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer locale={loc} source={post.slug} />
    </>
  );
}
