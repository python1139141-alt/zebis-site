import Link from "next/link";
import ArticleCard from "../../components/ArticleCard";
import { ARTICLES } from "../../lib/data";

export const metadata = {
  title: "Latest articles",
  description: "Latest ZEBIS articles across all seven categories. Prototype articles are dummy content.",
};

export default function BlogPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs"><Link href="/">Home</Link> / Latest articles</p>
        <h1>Latest articles</h1>
        <p className="page-lede">
          Every article below is dummy content for design preview, marked as
          such on each card. Real articles will replace them before launch.
        </p>
      </div>
      <section className="section" style={{ borderTop: "none", paddingTop: 24 }}>
        <div className="card-grid">
          {ARTICLES.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>
    </div>
  );
}
