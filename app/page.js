import Link from "next/link";
import Image from "next/image";
import ArticleCard from "../components/ArticleCard";
import SearchForm from "../components/SearchForm";
import { T } from "../lib/i18n";
import {
  ARTICLES,
  CATEGORIES,
  DOMAINS,
  DUMMY_CHART,
  articlesInCategory,
  CAT_KEYS,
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
            <p className="eyebrow"><T k="heroEyebrow" /></p>
            <h1>
              <T k="heroTitleA" /> <span className="hl"><T k="heroTitleB" /></span>
            </h1>
            <p className="hero-lede"><T k="heroLede" /></p>
            <SearchForm
              className="hero-search"
              inputId="hero-q"
              placeholderKey="heroSearchPh"
            />
            <div className="pill-row">
              <span className="pill-label"><T k="browseDomain" /></span>
              {DOMAINS.map((d, i) => (
                <Link key={d.slug} className={i % 2 ? "pill green" : "pill"} href={`/domains/${d.slug}/`}>
                  <T k={d.slug} />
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
              <T k="chipCats" />
              <small><T k="chipCatsSub" /></small>
            </div>
            <div className="hero-chip chip-b">
              <T k="chipListen" />
              <small><T k="chipListenSub" /></small>
            </div>
            <span className="dummy-badge"><T k="dummyPicture" /></span>
          </div>
        </div>
      </section>

      {/* Category pill buttons, clear and colourful */}
      <section className="section" style={{ paddingTop: 34, paddingBottom: 6 }}>
        <div className="container">
          <div className="pill-row" aria-label="Categories">
            <span className="pill-label"><T k="categoriesLabel" /></span>
            {CATEGORIES.map((c, i) => (
              <Link key={c.slug} className={i % 2 ? "pill green" : "pill"} href={`/categories/${c.slug}/`}>
                <T k={CAT_KEYS[c.slug] + "_short"} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending: 5 blogs with pictures up front */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2><T k="trending" /></h2>
            <Link href="/blog/"><T k="allArticles" /> <span className="dir-arrow">→</span></Link>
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
          <div className="stat"><strong data-count="7">7</strong><span><T k="statCats" /></span></div>
          <div className="stat"><strong data-count="3">3</strong><span><T k="statDomains" /></span></div>
          <div className="stat"><strong><T k="daily" /></strong><span><T k="statDaily" /></span></div>
          <div className="stat"><strong><T k="open" /></strong><span><T k="statOpen" /></span></div>
        </div>
      </section>

      {/* Categories with picture tiles */}
      <section className="section band">
        <div className="container">
          <div className="section-head">
            <h2><T k="exploreCat" /></h2>
            <Link href="/categories/"><T k="allCategories" /> <span className="dir-arrow">→</span></Link>
          </div>
          <div className="category-grid">
            {CATEGORIES.map((c) => (
              <div key={c.slug} className="category-tile" data-reveal>
                <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${c.image}`} alt="" width={700} height={460}
                  sizes="(max-width: 680px) 100vw, 420px" />
                <div className="tile-body">
                  <h3><Link href={`/categories/${c.slug}/`}><T k={CAT_KEYS[c.slug]} /></Link></h3>
                  <p>{articlesInCategory(c.slug).length} <T k="dummyArticles" /></p>
                  <Link className="tile-link" href={`/categories/${c.slug}/`}><T k="readArticles" /></Link>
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
            <h2><T k="latest" /></h2>
            <Link href="/blog/"><T k="viewAll" /> <span className="dir-arrow">→</span></Link>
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
            <h2><T k="insights" /></h2>
          </div>
          <div className="insights-grid">
            <div className="chart-box" data-reveal>
              <h3><T k="chartTitle" /></h3>
              <p className="chart-note">
                <T k="chartNote" /> <span className="dummy-badge"><T k="dummyData" /></span>
              </p>
              {DUMMY_CHART.bars.map((bar, i) => (
                <div className="chart-row" key={bar.label}>
                  <span><T k={CAT_KEYS[CATEGORIES[i].slug] + "_short"} /></span>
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
              <h3><T k="popularTopics" /></h3>
              <p><T k="popularText" /></p>
              <div className="pill-row">
                {CATEGORIES.map((c, i) => (
                  <Link key={c.slug} className={i % 2 ? "pill green" : "pill"} href={`/categories/${c.slug}/`}>
                    <T k={CAT_KEYS[c.slug] + "_short"} />
                  </Link>
                ))}
              </div>
              <p style={{ marginTop: 22 }}>
                <Link className="btn btn-green" href="/blog/"><T k="readLatest" /></Link>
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
              <p className="eyebrow"><T k="aboutZebis" /></p>
              <h2 style={{ fontSize: "clamp(1.8rem,3.4vw,2.5rem)" }}><T k="tagline" /></h2>
              <p className="section-intro"><T k="aboutText" /></p>
              <div className="pill-row" style={{ marginTop: 20 }}>
                <Link className="btn btn-primary" href="/about/"><T k="moreAbout" /></Link>
                <Link className="btn" href="/contact/"><T k="contactUs" /></Link>
              </div>
            </div>
            <div className="hero-photo" data-reveal>
              <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/community.jpg`} alt="People sitting together looking at the sea — dummy picture"
                width={900} height={600} sizes="(max-width: 1024px) 100vw, 560px" />
              <span className="dummy-badge"><T k="dummyPicture" /></span>
            </div>
          </div>
          <div className="goals-grid">
            <div className="goal" data-reveal>
              <h3><T k="goal1T" /></h3>
              <p><T k="goal1" /></p>
            </div>
            <div className="goal" data-reveal>
              <h3><T k="goal2T" /></h3>
              <p><T k="goal2" /></p>
            </div>
            <div className="goal" data-reveal>
              <h3><T k="goal3T" /></h3>
              <p><T k="goal3" /></p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
