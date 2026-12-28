"use client";

import Link from "next/link";
import { AutoText, CAT_KEYS, useLang } from "../lib/i18n";
import Cover from "./Cover";
import { categoryBySlug, domainBySlug, formatDate } from "../lib/data";

export default function ArticleCard({ article, variant = "" }) {
  const { t, lang } = useLang();
  const category = categoryBySlug(article.category);
  const domain = domainBySlug(article.domain);
  return (
    <article className={`card ${variant}`} data-reveal>
      <Link href={`/blog/${article.slug}/`} className="card-cover" tabIndex={-1} aria-hidden="true">
        <Cover src={article.image} alt="" />
        <span className="dummy-badge">{t("dummyPicture")}</span>
      </Link>
      <div className="card-body">
        <p className="card-meta">
          <Link href={`/categories/${category.slug}/`} className={`cat-label ${category.accent}`}>
            {t(CAT_KEYS[category.slug] + "_short")}
          </Link>
          <span className="dummy-badge">{t("dummyContent")}</span>
        </p>
        <h3>
          <Link href={`/blog/${article.slug}/`}><AutoText text={article.title} /></Link>
        </h3>
        <p className="card-excerpt"><AutoText text={article.excerpt} /></p>
        <p className="byline">
          {t("team")} · {formatDate(article.date, lang)} · {article.readingTime} {t("minRead")} ·{" "}
          <Link href={`/domains/${domain.slug}/`}>{t(domain.slug)}</Link>
        </p>
      </div>
    </article>
  );
}
