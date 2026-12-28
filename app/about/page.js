import Link from "next/link";
import { CATEGORIES, DOMAINS , CAT_KEYS} from "../../lib/data";
import { AutoText, T } from "../../lib/i18n";

export const metadata = {
  title: "About ZEBIS",
  description: "ZEBIS is a non-profit initiative sharing facts and practical ideas across seven categories and three domains.",
};

export default function AboutPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs"><Link href="/"><T k="home" /></Link> / <T k="about" /></p>
        <p className="eyebrow"><T k="aboutZebis" /></p>
        <h1><T k="tagline" /></h1>
        <p className="page-lede"><T k="aboutText" /></p>
      </div>
      <div className="prose">
        <h2><T k="whatPublish" /></h2>
        <p><AutoText text="Articles that explain an issue plainly, show where the information comes from, and set out what readers and community groups can do next. Every article can also be listened to in audio, for readers who prefer to hear a piece rather than read it." /></p>
        <h2><T k="threeDomains" /></h2>
        <ul>
          {DOMAINS.map((d) => (
            <li key={d.slug}>
              <Link href={`/domains/${d.slug}/`}><strong><T k={d.slug} /></strong></Link>{" "}
              — <T k={"dom_" + d.slug + "_d"} />
            </li>
          ))}
        </ul>
        <h2><T k="sevenCategories" /></h2>
        <ul>
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={`/categories/${c.slug}/`}><strong><T k={CAT_KEYS[c.slug]} /></strong></Link>{" "}
              — <T k={CAT_KEYS[c.slug] + "_d"} />
            </li>
          ))}
        </ul>
        <h2><T k="aboutPrototype" /></h2>
        <p><AutoText text="This website is a design prototype. Articles marked dummy content are placeholders written to show the layout; they are not published research and should not be quoted. Real articles, checked sources and final contact details will be added before launch." /></p>
        <p>
          <AutoText text="Questions about ZEBIS can be sent through the contact page once it is connected." />{" "}
          <Link href="/contact/"><T k="contact" /></Link>
        </p>
      </div>
    </div>
  );
}
