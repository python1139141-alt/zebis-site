import Link from "next/link";
import Image from "next/image";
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
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <div key={c.slug} className="category-tile" data-reveal>
              <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${c.image}`} alt="" width={700} height={460}
                sizes="(max-width: 680px) 100vw, 420px" />
              <div className="tile-body">
                <h3><Link href={`/categories/${c.slug}/`}>{c.name}</Link></h3>
                <p>{c.description}</p>
                <p>{articlesInCategory(c.slug).length} dummy articles · dummy picture</p>
                <Link className="tile-link" href={`/categories/${c.slug}/`}>Read articles</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
