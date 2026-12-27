import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "../../../components/ArticleCard";
import { CATEGORIES, articlesInCategory, categoryBySlug } from "../../../lib/data";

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
          <Link href="/">Home</Link> / <Link href="/categories/">Categories</Link> / {category.name}
        </p>
        <p className="eyebrow">Category</p>
        <h1>{category.name}</h1>
        <p className="page-lede">{category.description}</p>
      </div>
      <section className="section" style={{ borderTop: "none", paddingTop: 24 }}>
        <div className="card-grid">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
        <div className="related">
          <h2>Other categories</h2>
          <div className="topic-list">
            {others.map((c) => (
              <Link key={c.slug} href={`/categories/${c.slug}/`}>{c.name}</Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
