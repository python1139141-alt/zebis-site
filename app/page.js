import Link from "next/link";
import Image from "next/image";
import ArticleCard from "../components/ArticleCard";
import SearchForm from "../components/SearchForm";
import {
  ARTICLES,
  CATEGORIES,
  DOMAINS,
  DUMMY_CHART,
  articlesInCategory,
} from "../lib/data";

export const metadata = {
  title: "ZEBIS — Impact Beyond Boundaries",
  description:
    "Facts and insights on health, education, social justice, environment and inclusive growth. Prototype with dummy content.",
};

export default function HomePage() {
  const trending = ARTICLES.filter((a) => a.trending).slice(0, 5);
  const latest = ARTICLES.slice(0, 6);
  const maxBar = Math.max(...DUMMY_CHART.bars.map((b) => b.value));

  return (
    <>
      {/* Hero: light blue, clear search, domain pill buttons, photo */}
      <section className="hero">
        <div className="container hero-grid">
          <div data-hero>
            <p className="eyebrow">ZEBIS · Impact Beyond Boundaries</p>
            <h1>
              Get facts and insights on <span className="hl">topics that matter</span>
            </h1>
            <p className="hero-lede">
              Research and practical ideas across health, education, social
              justice, the environment and inclusive growth — written plainly,
              with sources shown. Every article can also be listened to.
            </p>
            <SearchForm
              className="hero-search"
              inputId="hero-q"
              placeholder="Search topics, e.g. climate, schools, jobs"
            />
            <div className="pill-row">
              <span className="pill-label">Browse by domain:</span>
              {DOMAINS.map((d) => (
                <Link key={d.slug} className="pill" href={`/domains/${d.slug}/`}>
                  {d.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="hero-photo" data-hero>
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/hero.jpg`}
              alt="Children smiling together — dummy picture for design preview"
              width={900}
              height={640}
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
            />
            <div className="hero-chip chip-a">
              7 categories
              <small>health to gender equality</small>
            </div>
            <div className="hero-chip chip-b">
              Listen to articles
              <small>audio on every story</small>
            </div>
            <span className="dummy-badge">Dummy picture</span>
          </div>
        </div>
      </section>

      {/* Category pill buttons, clear and colourful */}
      <section className="section" style={{ paddingTop: 34, paddingBottom: 6 }}>
        <div className="container">
          <div className="pill-row" aria-label="Categories">
            <span className="pill-label">Categories:</span>
            {CATEGORIES.map((c, i) => (
              <Link key={c.slug} className={i % 2 ? "pill green" : "pill"} href={`/categories/${c.slug}/`}>
                {c.short}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending: 5 blogs with pictures up front */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Trending articles</h2>
            <Link href="/blog/">All articles →</Link>
          </div>
          <div className="trending-grid">
            {trending.map((a, i) => (
              <ArticleCard
                key={a.slug}
                article={a}
                variant={i === 0 ? "trending-main" : "mini-card"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="stats-strip" aria-label="About ZEBIS in numbers">
        <div className="container stats-grid">
          <div className="stat"><strong data-count="7">7</strong><span>core categories</span></div>
          <div className="stat"><strong data-count="3">3</strong><span>domains: country, individual, organization</span></div>
          <div className="stat"><strong>Daily</strong><span>new articles planned</span></div>
          <div className="stat"><strong>Open</strong><span>free to read, with audio on every article</span></div>
        </div>
      </section>

      {/* Categories with picture tiles */}
      <section className="section band">
        <div className="container">
          <div className="section-head">
            <h2>Explore by category</h2>
            <Link href="/categories/">All categories →</Link>
          </div>
          <div className="category-grid">
            {CATEGORIES.map((c) => (
              <div key={c.slug} className="category-tile" data-reveal>
                <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${c.image}`} alt="" width={700} height={460}
                  sizes="(max-width: 680px) 100vw, 420px" />
                <div className="tile-body">
                  <h3><Link href={`/categories/${c.slug}/`}>{c.name}</Link></h3>
                  <p>{articlesInCategory(c.slug).length} dummy articles · dummy picture</p>
                  <Link className="tile-link" href={`/categories/${c.slug}/`}>Read articles</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest articles */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Latest articles</h2>
            <Link href="/blog/">View all →</Link>
          </div>
          <div className="card-grid">
            {latest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>

      {/* Insights chart + popular topics side panel */}
      <section className="section band">
        <div className="container">
          <div className="section-head">
            <h2>Insights</h2>
          </div>
          <div className="insights-grid">
            <div className="chart-box" data-reveal>
              <h3>{DUMMY_CHART.title}</h3>
              <p className="chart-note">
                {DUMMY_CHART.note} <span className="dummy-badge">Dummy data</span>
              </p>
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
            <aside className="side-panel" data-reveal>
              <h3>Popular topics</h3>
              <p>Jump straight into a topic. Every article below is dummy content for design preview.</p>
              <div className="pill-row">
                {CATEGORIES.map((c) => (
                  <Link key={c.slug} className="pill" href={`/categories/${c.slug}/`}>
                    {c.short}
                  </Link>
                ))}
              </div>
              <p style={{ marginTop: 22 }}>
                <Link className="btn btn-green" href="/blog/">Read latest articles</Link>
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* About band with photo */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div data-reveal>
              <p className="eyebrow">About ZEBIS</p>
              <h2 style={{ fontSize: "clamp(1.8rem,3.4vw,2.5rem)" }}>Impact Beyond Boundaries</h2>
              <p className="section-intro">
                ZEBIS is a non-profit initiative sharing daily insights and
                practical ideas across health, education, social justice,
                environment, sustainable communities, economic opportunity and
                inclusion.
              </p>
              <div className="pill-row" style={{ marginTop: 20 }}>
                <Link className="btn btn-primary" href="/about/">More about ZEBIS</Link>
                <Link className="btn" href="/contact/">Contact us</Link>
              </div>
            </div>
            <div className="hero-photo" data-reveal>
              <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/community.jpg`} alt="People sitting together looking at the sea — dummy picture"
                width={900} height={600} sizes="(max-width: 1024px) 100vw, 560px" />
              <span className="dummy-badge">Dummy picture</span>
            </div>
          </div>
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
        </div>
      </section>
    </>
  );
}
