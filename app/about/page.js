import Link from "next/link";
import { CATEGORIES, DOMAINS } from "../../lib/data";

export const metadata = {
  title: "About ZEBIS",
  description: "ZEBIS is a non-profit initiative sharing facts and practical ideas across seven categories and three domains.",
};

export default function AboutPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs"><Link href="/">Home</Link> / About</p>
        <p className="eyebrow">About ZEBIS</p>
        <h1>Impact Beyond Boundaries</h1>
        <p className="page-lede">
          ZEBIS is a non-profit initiative sharing daily insights and
          practical ideas across health, education, social justice,
          environment, sustainable communities, economic opportunity and
          inclusion.
        </p>
      </div>
      <div className="prose">
        <h2>What we publish</h2>
        <p>
          Articles that explain an issue plainly, show where the information
          comes from, and set out what readers and community groups can do
          next. Every article can also be listened to in audio, for readers
          who prefer to hear a piece rather than read it.
        </p>
        <h2>Three domains</h2>
        <ul>
          {DOMAINS.map((d) => (
            <li key={d.slug}>
              <Link href={`/domains/${d.slug}/`}><strong>{d.name}</strong></Link>{" "}
              — {d.description}
            </li>
          ))}
        </ul>
        <h2>Seven categories</h2>
        <ul>
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={`/categories/${c.slug}/`}><strong>{c.name}</strong></Link>{" "}
              — {c.description}
            </li>
          ))}
        </ul>
        <h2>About this prototype</h2>
        <p>
          This website is a design prototype. Articles marked dummy content
          are placeholders written to show the layout; they are not published
          research and should not be quoted. Real articles, checked sources
          and final contact details will be added before launch.
        </p>
        <p>
          Questions about ZEBIS can be sent through the{" "}
          <Link href="/contact/">contact page</Link> once it is connected.
        </p>
      </div>
    </div>
  );
}
