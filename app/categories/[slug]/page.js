import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "../../../components/ArticleCard";
import { CATEGORIES, articlesInCategory, categoryBySlug } from "../../../lib/data";
import { CAT_KEYS, T } from "../../../lib/i18n";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: `${category.description} Articles in this prototype are dummy content.`,
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();
  const articles = articlesInCategory(slug);
  const others = CATEGORIES.filter((c) => c.slug !== slug);

  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs">
          <Link href="/"><T k="home" /></Link> / <Link href="/categories/"><T k="categories" /></Link> / <T k={CAT_KEYS[category.slug]} />
        </p>
        <p className="eyebrow"><T k="category" /></p>
        <h1><T k={CAT_KEYS[category.slug]} /></h1>
        <p className="page-lede"><T k={CAT_KEYS[category.slug] + "_d"} /></p>
      </div>
      <section className="section" style={{ borderTop: "none", paddingTop: 24 }}>
        <div className="card-grid">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
        <div className="related">
          <h2><T k="otherCategories" /></h2>
          <div className="topic-list">
            {others.map((c) => (
              <Link key={c.slug} href={`/categories/${c.slug}/`}><T k={CAT_KEYS[c.slug]} /></Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
