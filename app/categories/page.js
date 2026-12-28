import Link from "next/link";
import Image from "next/image";
import { CATEGORIES, articlesInCategory , CAT_KEYS} from "../../lib/data";
import { T } from "../../lib/i18n";

export const metadata = {
  title: "Categories",
  description: "The seven ZEBIS categories: health, education, social justice, environment, sustainable communities, economic growth and gender equality.",
};

export default function CategoriesPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs"><Link href="/"><T k="home" /></Link> / <T k="categories" /></p>
        <h1><T k="categories" /></h1>
        <p className="page-lede"><T k="categoriesLede" /></p>
      </div>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <div key={c.slug} className="category-tile" data-reveal>
              <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${c.image}`} alt="" width={700} height={460}
                sizes="(max-width: 680px) 100vw, 420px" />
              <div className="tile-body">
                <h3><Link href={`/categories/${c.slug}/`}><T k={CAT_KEYS[c.slug]} /></Link></h3>
                <p><T k={CAT_KEYS[c.slug] + "_d"} /></p>
                <p>{articlesInCategory(c.slug).length} <T k="dummyArticles" /></p>
                <Link className="tile-link" href={`/categories/${c.slug}/`}><T k="readArticles" /></Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
