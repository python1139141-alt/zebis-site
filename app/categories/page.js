import Link from "next/link";
import { CATEGORIES, articlesInCategory } from "../../lib/data";

export const metadata = {
  title: "Categories",
  description: "The seven ZEBIS categories: health, education, social justice, environment, sustainable communities, economic growth and gender equality.",
};

export default function CategoriesPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs"><Link href="/">Home</Link> / Categories</p>
        <h1>Categories</h1>
        <p className="page-lede">
          ZEBIS publishes across seven categories. Articles in this prototype
          are dummy content for design preview.
        </p>
      </div>
      <section className="section" style={{ borderTop: "none", paddingTop: 24 }}>
        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <div key={c.slug} className={`category-tile ${c.accent}`}>
              <h3><Link href={`/categories/${c.slug}/`}>{c.name}</Link></h3>
              <p>{c.description}</p>
              <p className="byline">{articlesInCategory(c.slug).length} dummy articles</p>
              <p style={{ marginTop: 12 }}>
                <Link className="tile-link" href={`/categories/${c.slug}/`}>Read articles →</Link>
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
