import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "../../../components/ArticleCard";
import { DOMAINS, articlesInDomain, domainBySlug } from "../../../lib/data";
import { T } from "../../../lib/i18n";

export function generateStaticParams() {
  return DOMAINS.map((d) => ({ domain: d.slug }));
}

export async function generateMetadata({ params }) {
  const { domain: slug } = await params;
  const domain = domainBySlug(slug);
  if (!domain) return {};
  return {
    title: `${domain.name} domain`,
    description: `${domain.description} Articles in this prototype are dummy content.`,
  };
}

export default async function DomainPage({ params }) {
  const { domain: slug } = await params;
  const domain = domainBySlug(slug);
  if (!domain) notFound();
  const articles = articlesInDomain(slug);
  const others = DOMAINS.filter((d) => d.slug !== slug);

  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs">
          <Link href="/"><T k="home" /></Link> / <T k="domains" /> / <T k={domain.slug} />
        </p>
        <p className="eyebrow"><T k="domain" /></p>
        <h1><T k={domain.slug} /></h1>
        <p className="page-lede"><T k={"dom_" + domain.slug + "_d"} /></p>
      </div>
      <section className="section" style={{ borderTop: "none", paddingTop: 24 }}>
        <div className="card-grid">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
        <div className="related">
          <h2><T k="otherDomains" /></h2>
          <div className="topic-list">
            {others.map((d) => (
              <Link key={d.slug} href={`/domains/${d.slug}/`}><T k={d.slug} /></Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
