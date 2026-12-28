import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ArticleCard from "../../../components/ArticleCard";
import ListenButton from "../../../components/ListenButton";
import {
  ARTICLES,
  CATEGORIES,
  articleBySlug,
  categoryBySlug,
  domainBySlug,
  formatDate,
  relatedArticles,
} from "../../../lib/data";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: `${article.excerpt} (Dummy content for design preview.)`,
    keywords: article.tags,
    openGraph: { type: "article", title: article.title, description: article.excerpt },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();
  const category = categoryBySlug(article.category);
  const domain = domainBySlug(article.domain);
  const related = relatedArticles(article);

  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs">
          <Link href="/">Home</Link> /{" "}
          <Link href={`/categories/${category.slug}/`}>{category.name}</Link> /{" "}
          {article.title}
        </p>
      </div>

      <div className="article-layout">
        <article className="article-wrap">
          <p className="card-meta">
            <Link href={`/categories/${category.slug}/`} className={`cat-label ${category.accent}`}>
              {category.name}
            </Link>
            <span className="dummy-badge">Dummy content</span>
          </p>
          <h1>{article.title}</h1>
          <p className="article-standfirst">{article.excerpt}</p>
          <div className="article-byline">
            <span>By ZEBIS Team</span>
            <span>{formatDate(article.date)}</span>
            <span>{article.readingTime} min read</span>
            <span>
              Domain: <Link href={`/domains/${domain.slug}/`}>{domain.name}</Link>
            </span>
          </div>

          <figure className="article-hero" style={{ margin: 0 }}>
            <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${article.image}`} alt={`${article.title} — dummy picture`}
              width={1000} height={600} priority
              sizes="(max-width: 1024px) 100vw, 820px" />
            <span className="dummy-badge">Dummy picture</span>
          </figure>
          <p className="img-caption">
            Dummy picture for design preview — a real, relevant photo will sit here at launch.
          </p>

          <p className="dummy-notice">
            This is dummy content for design preview. The text, date and
            reading time are placeholders and are not published research.
          </p>

          <div className="article-body">
            {article.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="tag-list" aria-label="Keywords">
            {article.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <p>
            Filed under{" "}
            <Link href={`/categories/${category.slug}/`}>{category.name}</Link>{" "}
            · Domain{" "}
            <Link href={`/domains/${domain.slug}/`}>{domain.name}</Link>
          </p>
        </article>

        <aside className="article-sidebar">
          <ListenButton title={article.title} paragraphs={article.body} />

          {related.length ? (
            <div className="side-box">
              <h3>Related articles</h3>
              <div className="side-related">
                {related.map((a) => (
                  <Link key={a.slug} href={`/blog/${a.slug}/`}>
                    <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${a.image}`} alt="" width={172} height={132} />
                    <span>
                      <strong>{a.title}</strong>
                      <small>{formatDate(a.date)} · {a.readingTime} min read · Dummy</small>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <div className="side-box">
            <h3>Browse categories</h3>
            <div className="pill-row">
              {CATEGORIES.map((c, i) => (
                <Link key={c.slug} className={i % 2 ? "pill green" : "pill"}
                  href={`/categories/${c.slug}/`}>
                  {c.short}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {related.length ? (
        <div className="related" style={{ paddingBottom: 64 }}>
          <h2>More to read</h2>
          <div className="card-grid">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
