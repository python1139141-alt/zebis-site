import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ArticleCard from "../../../components/ArticleCard";
import ListenButton from "../../../components/ListenButton";
import {
  ARTICLES,
  CATEGORIES,
  articleBySlug,
  categoryBySlug,
  domainBySlug,
  relatedArticles,
  CAT_KEYS,
} from "../../../lib/data";
import { AutoText, DateText, T } from "../../../lib/i18n";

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
          <Link href="/"><T k="home" /></Link> /{" "}
          <Link href={`/categories/${category.slug}/`}><T k={CAT_KEYS[category.slug]} /></Link> /{" "}
          <AutoText text={article.title} />
        </p>
      </div>

      <div className="article-layout">
        <article className="article-wrap">
          <p className="card-meta">
            <Link href={`/categories/${category.slug}/`} className={`cat-label ${category.accent}`}>
              <T k={CAT_KEYS[category.slug]} />
            </Link>
            <span className="dummy-badge"><T k="dummyContent" /></span>
          </p>
          <h1><AutoText text={article.title} /></h1>
          <p className="article-standfirst"><AutoText text={article.excerpt} /></p>
          <div className="article-byline">
            <span><T k="byTeam" /></span>
            <span><DateText iso={article.date} /></span>
            <span>{article.readingTime} <T k="minRead" /></span>
            <span>
              <T k="domain" />: <Link href={`/domains/${domain.slug}/`}><T k={domain.slug} /></Link>
            </span>
          </div>

          <figure className="article-hero" style={{ margin: 0 }}>
            <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${article.image}`} alt={`${article.title} — dummy picture`}
              width={1000} height={600} priority
              sizes="(max-width: 1024px) 100vw, 820px" />
            <span className="dummy-badge"><T k="dummyPicture" /></span>
          </figure>
          <p className="img-caption"><T k="imgCaption" /></p>

          <p className="dummy-notice"><T k="dummyNotice" /></p>

          <div className="article-body">
            {article.body.map((paragraph, i) => (
              <p key={i}><AutoText text={paragraph} /></p>
            ))}
          </div>

          <div className="tag-list" aria-label="Keywords">
            {article.tags.map((tag) => (
              <span key={tag}><AutoText text={tag} /></span>
            ))}
          </div>
          <p>
            <T k="filedUnder" />{" "}
            <Link href={`/categories/${category.slug}/`}><T k={CAT_KEYS[category.slug]} /></Link>{" "}
            · <T k="domain" />{" "}
            <Link href={`/domains/${domain.slug}/`}><T k={domain.slug} /></Link>
          </p>
        </article>

        <aside className="article-sidebar">
          <ListenButton title={article.title} paragraphs={article.body} />

          {related.length ? (
            <div className="side-box">
              <h3><T k="related" /></h3>
              <div className="side-related">
                {related.map((a) => (
                  <Link key={a.slug} href={`/blog/${a.slug}/`}>
                    <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${a.image}`} alt="" width={172} height={132} />
                    <span>
                      <strong><AutoText text={a.title} /></strong>
                      <small><DateText iso={a.date} /> · {a.readingTime} <T k="minRead" /> · <T k="dummy" /></small>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <div className="side-box">
            <h3><T k="browseCategories" /></h3>
            <div className="pill-row">
              {CATEGORIES.map((c, i) => (
                <Link key={c.slug} className={i % 2 ? "pill green" : "pill"}
                  href={`/categories/${c.slug}/`}>
                  <T k={CAT_KEYS[c.slug] + "_short"} />
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {related.length ? (
        <div className="related" style={{ paddingBottom: 64 }}>
          <h2><T k="moreToRead" /></h2>
          <div className="card-grid">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
