import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "../../../components/ArticleCard";
import Cover from "../../../components/Cover";
import ListenButton from "../../../components/ListenButton";
import {
  ARTICLES,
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
        <Cover categorySlug={article.category} large />
        <p className="dummy-notice">
          This is dummy content for design preview. The text, date and
          reading time are placeholders and are not published research.
        </p>
        <ListenButton title={article.title} paragraphs={article.body} />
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
        {related.length ? (
          <div className="related">
            <h2>Related articles</h2>
            <div className="card-grid">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </div>
        ) : null}
      </article>
    </div>
  );
}
