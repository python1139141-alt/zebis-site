"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "../lib/i18n";
import { CATEGORIES, DOMAINS , CAT_KEYS} from "../lib/data";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/zebis-logo.jpg`}
            alt="ZEBIS — Impact Beyond Boundaries" width={1000} height={518}
            className="footer-logo-img" />
          <p className="footer-note">{t("footerNote1")}</p>
          <p className="footer-note">{t("footerNote2")}</p>
        </div>
        <nav aria-label="Categories">
          <h3>{t("categories")}</h3>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}/`}>
              {t(CAT_KEYS[c.slug])}
            </Link>
          ))}
        </nav>
        <nav aria-label="Domains and pages">
          <h3>{t("domains")}</h3>
          {DOMAINS.map((d) => (
            <Link key={d.slug} href={`/domains/${d.slug}/`}>
              {t(d.slug)}
            </Link>
          ))}
          <h3 className="footer-subhead">ZEBIS</h3>
          <Link href="/about/">{t("about")}</Link>
          <Link href="/blog/">{t("latest")}</Link>
          <Link href="/search/">{t("search")}</Link>
          <Link href="/contact/">{t("contact")}</Link>
        </nav>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>{t("footerBottom")}</span>
        </div>
      </div>
    </footer>
  );
}
