import Link from "next/link";
import Cover from "./Cover";
import { categoryBySlug, domainBySlug, formatDate } from "../lib/data";

export default function ArticleCard({ article, variant = "" }) {
  const category = categoryBySlug(article.category);
  const domain = domainBySlug(article.domain);
  return (
    <article className={`card ${variant}`} data-reveal>
      <Link href={`/blog/${article.slug}/`} className="card-cover" tabIndex={-1} aria-hidden="true">
        <Cover src={article.image} alt="" />
        <span className="dummy-badge">Dummy picture</span>
      </Link>
      <div className="card-body">
        <p className="card-meta">
          <Link href={`/categories/${category.slug}/`} className={`cat-label ${category.accent}`}>
            {category.short}
          </Link>
          <span className="dummy-badge">Dummy content</span>
        </p>
        <h3>
          <Link href={`/blog/${article.slug}/`}>{article.title}</Link>
        </h3>
        <p className="card-excerpt">{article.excerpt}</p>
        <p className="byline">
          ZEBIS Team · {formatDate(article.date)} · {article.readingTime} min read ·{" "}
          <Link href={`/domains/${domain.slug}/`}>{domain.name}</Link>
        </p>
      </div>
    </article>
  );
}
