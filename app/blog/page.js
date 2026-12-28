import Link from "next/link";
import ArticleCard from "../../components/ArticleCard";
import { ARTICLES } from "../../lib/data";
import { T } from "../../lib/i18n";

export const metadata = {
  title: "Latest articles",
  description: "Latest ZEBIS articles across all seven categories. Prototype articles are dummy content.",
};

export default function BlogPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs"><Link href="/"><T k="home" /></Link> / <T k="latest" /></p>
        <h1><T k="latest" /></h1>
        <p className="page-lede"><T k="blogLede" /></p>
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
