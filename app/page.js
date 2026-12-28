import Link from "next/link";
import ArticleCard from "../components/ArticleCard";
import Cover from "../components/Cover";
import SearchForm from "../components/SearchForm";
import {
  ARTICLES,
  CATEGORIES,
  DOMAINS,
  DUMMY_CHART,
  categoryBySlug,
  formatDate,
} from "../lib/data";

export const metadata = {
  title: "ZEBIS — Impact Beyond Boundaries",
  description:
    "Facts and insights on health, education, social justice, environment and inclusive growth. Prototype with dummy content.",
};

export default function HomePage() {
  const trending = ARTICLES.filter((a) => a.trending).slice(0, 6);
  const featured = ARTICLES.find((a) => a.featured) || ARTICLES[0];
  const featuredSide = ARTICLES.filter((a) => a.slug !== featured.slug).slice(0, 3);
  const latest = ARTICLES.slice(0, 6);
  const maxBar = Math.max(...DUMMY_CHART.bars.map((b) => b.value));

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-inner" data-hero>
            <p className="eyebrow">ZEBIS · Impact Beyond Boundaries</p>
            <h1>Get facts and insights on topics that matter</h1>
            <p className="hero-lede">
              Research and practical ideas across health, education, social
              justice, the environment and inclusive growth — written plainly,
              with sources shown.
            </p>
            <SearchForm
              className="hero-search"
              inputId="hero-q"
              placeholder="Search topics, e.g. climate, schools, jobs"
            />
            <p className="hero-domains">
              Browse by domain:{" "}
              {DOMAINS.map((d, i) => (
                <span key={d.slug}>
                  {i > 0 ? " · " : ""}
                  <Link href={`/domains/${d.slug}/`}>{d.name}</Link>
                </span>
              ))}
            </p>
          </div>
          <aside className="hero-panel" data-hero aria-label="Planned coverage at a glance">
            <div className="hero-panel-head">
              <h2>Coverage at a glance</h2>
              <span className="dummy-badge">Dummy data</span>
            </div>
            <p className="hero-panel-note">{DUMMY_CHART.title}. {DUMMY_CHART.note}</p>
            {DUMMY_CHART.bars.slice(0, 5).map((bar, i) => (
              <div className="chart-row compact" key={bar.label}>
                <span>{bar.label}</span>
                <div className="chart-track">
                  <div
                    data-bar
                    data-bar
                    className={i % 2 ? "chart-bar green" : "chart-bar"}
                    style={{ width: `${Math.round((bar.value / maxBar) * 100)}%` }}
                  />
                </div>
                <span className="chart-value">{bar.value}</span>
              </div>
            ))}
            <p className="hero-panel-foot">
              Seven categories, three domains, one article a day — planned.
            </p>
          </aside>
        </div>
      </section>

      <section className="stats-strip" aria-label="About ZEBIS in numbers">
        <div className="container stats-grid">
          <div className="stat"><strong data-count="7">7</strong><span>core categories</span></div>
          <div className="stat"><strong data-count="3">3</strong><span>domains: country, individual, organization</span></div>
          <div className="stat"><strong>Daily</strong><span>new articles planned</span></div>
          <div className="stat"><strong>Open</strong><span>free to read, with audio on every article</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Trending posts</h2>
            <Link href="/blog/">All articles</Link>
          </div>
          <div className="card-grid">
            {trending.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Featured story</h2>
          </div>
          <div className="featured-grid">
            <article className="featured-main" data-reveal>
              <Link href={`/blog/${featured.slug}/`} aria-hidden="true" tabIndex={-1}>
                <Cover categorySlug={featured.category} large />
              </Link>
              <p className="card-meta">
                <Link
                  href={`/categories/${featured.category}/`}
                  className={`cat-label ${categoryBySlug(featured.category).accent}`}
                >
                  {categoryBySlug(featured.category).short}
                </Link>
                <span className="dummy-badge">Dummy content</span>
              </p>
              <h3>
                <Link href={`/blog/${featured.slug}/`}>{featured.title}</Link>
              </h3>
              <p>{featured.excerpt}</p>
              <p className="byline">
                ZEBIS Team · {formatDate(featured.date)} · {featured.readingTime} min read
              </p>
            </article>
            <div className="featured-side" data-reveal>
              {featuredSide.map((a) => (
                <article key={a.slug}>
                  <p className="card-meta">
                    <Link
                      href={`/categories/${a.category}/`}
                      className={`cat-label ${categoryBySlug(a.category).accent}`}
                    >
                      {categoryBySlug(a.category).short}
                    </Link>
                    <span className="dummy-badge">Dummy content</span>
                  </p>
                  <h3>
                    <Link href={`/blog/${a.slug}/`}>{a.title}</Link>
                  </h3>
                  <p className="byline">
                    {formatDate(a.date)} · {a.readingTime} min read
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Popular topics</h2>
            <Link href="/categories/">All categories</Link>
          </div>
          <div className="topic-list">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/categories/${c.slug}/`}>
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Latest articles</h2>
            <Link href="/blog/">View all</Link>
          </div>
          <div className="card-grid">
            {latest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Insights</h2>
          </div>
          <div className="chart-box" data-reveal>
            <h3>{DUMMY_CHART.title}</h3>
            <p className="chart-note">{DUMMY_CHART.note}</p>
            {DUMMY_CHART.bars.map((bar, i) => (
              <div className="chart-row" key={bar.label}>
                <span>{bar.label}</span>
                <div className="chart-track">
                  <div
                    data-bar
                    className={i % 2 ? "chart-bar green" : "chart-bar"}
                    style={{ width: `${Math.round((bar.value / maxBar) * 100)}%` }}
                  />
                </div>
                <span className="chart-value">{bar.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Categories</h2>
          </div>
          <div className="category-grid">
            {CATEGORIES.map((c) => (
              <div key={c.slug} className={`category-tile ${c.accent}`} data-reveal>
                <h3>
                  <Link href={`/categories/${c.slug}/`}>{c.name}</Link>
                </h3>
                <p>{c.description}</p>
                <Link className="tile-link" href={`/categories/${c.slug}/`}>
                  Read articles →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-band">
        <div className="container">
          <p className="eyebrow">About ZEBIS</p>
          <h2>Impact Beyond Boundaries</h2>
          <p className="section-intro">
            ZEBIS is a non-profit initiative sharing daily insights and
            practical ideas across health, education, social justice,
            environment, sustainable communities, economic opportunity and
            inclusion.
          </p>
          <div className="goals-grid">
            <div className="goal" data-reveal>
              <h3>Peace and prosperity</h3>
              <p>Communities where every person can live with dignity, health, learning, fairness and opportunity.</p>
            </div>
            <div className="goal" data-reveal>
              <h3>A living planet</h3>
              <p>Climate action that protects oceans, forests, farms and cities for future generations.</p>
            </div>
            <div className="goal" data-reveal>
              <h3>Learning and care</h3>
              <p>Education and health services that reach everyone, including people far from a city.</p>
            </div>
          </div>
          <p style={{ marginTop: 26 }}>
            <Link href="/about/">More about ZEBIS →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
