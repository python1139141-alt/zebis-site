import Link from "next/link";
import { CATEGORIES, DOMAINS } from "../lib/data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-logo">ZEBIS</p>
          <p className="footer-note">
            Impact Beyond Boundaries. A non-profit initiative sharing facts,
            research and practical ideas on the goals that shape daily life.
          </p>
          <p className="footer-note">
            This is a design prototype. Articles marked dummy content are
            placeholders and are not published research.
          </p>
        </div>
        <nav aria-label="Categories">
          <h3>Categories</h3>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}/`}>
              {c.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Domains and pages">
          <h3>Domains</h3>
          {DOMAINS.map((d) => (
            <Link key={d.slug} href={`/domains/${d.slug}/`}>
              {d.name}
            </Link>
          ))}
          <h3 className="footer-subhead">ZEBIS</h3>
          <Link href="/about/">About</Link>
          <Link href="/blog/">Latest articles</Link>
          <Link href="/search/">Search</Link>
          <Link href="/contact/">Contact</Link>
        </nav>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© 2026 ZEBIS. Prototype build — real content pending.</span>
        </div>
      </div>
    </footer>
  );
}
