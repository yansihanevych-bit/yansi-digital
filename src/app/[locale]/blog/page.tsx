import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { t } from "@/content/dictionary";
import { siteDict } from "@/content/site";
import { bt } from "@/content/detail-types";
import { blogHero } from "@/content/blog";
import { blogPosts } from "@/content/blog-posts";
import { Footer } from "@/components/layout/Footer";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale as Locale;
  const title = `${bt(blogHero.heroHl1, loc)} ${bt(blogHero.heroHl2, loc)}`;
  const description = bt(blogHero.lead, loc);
  const path = loc === "uk" ? "/uk/blog" : "/blog";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

const arrowIcon = (
  <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" width="16" height="16">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loc = locale as Locale;
  const readMore = t(siteDict, loc, "blog_read_more");

  return (
    <>
      <section className="blog-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">{t(siteDict, loc, "bc_home")}</Link> / <span>{t(siteDict, loc, "nav_blog")}</span>
          </div>
          <div className="eyebrow mono">
            <span className="line" />
            <span>{bt(blogHero.eyebrow, loc)}</span>
          </div>
          <h1>
            {bt(blogHero.heroHl1, loc)}
            <br />
            {bt(blogHero.heroHl2, loc)}
          </h1>
          <p className="lead">{bt(blogHero.lead, loc)}</p>
        </div>
      </section>

      <section className="page-content" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="post-grid">
            {blogPosts.map((post, i) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="post-card">
                <div className="post-cover">
                  <span className="big-idx">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cat">{bt(post.category, loc)}</span>
                </div>
                <div className="post-body">
                  <div className="post-meta">
                    <span>{bt(post.date, loc)}</span>
                    <span>{bt(post.readTime, loc)}</span>
                  </div>
                  <h3>{bt(post.title, loc)}</h3>
                  <p>{bt(post.lead, loc)}</p>
                  <span className="go">
                    <span>{readMore}</span>
                    {arrowIcon}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer locale={loc} source="blog" />
    </>
  );
}
