"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CATEGORIES } from "../lib/data";
import { LANGS, CAT_KEYS, useLang } from "../lib/i18n";

// Opaque compact header. Search lives in the hero (home) and /search page;
// the header only carries a Search button so there is no duplicate search box.
const NAV = [
  { href: "/", key: "home" },
  { href: "/blog/", key: "latest" },
  { href: "/categories/", key: "categories" },
];
const NAV_AFTER = [
  { href: "/about/", key: "about" },
  { href: "/contact/", key: "contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLang();
  const pathname = usePathname() || "/";
  const isCurrent = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const navLink = ({ href, key }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      className={isCurrent(href) ? "nav-link current" : "nav-link"}
      aria-current={isCurrent(href) ? "page" : undefined}
    >
      {t(key)}
    </Link>
  );

  return (
    <header className="site-header">
      <div className="header-top container">
        <Link href="/" className="logo" aria-label="ZEBIS home">
          <span className="logo-mark" aria-hidden="true">Z</span>
          <span className="logo-text">
            ZEBIS
            <small>{t("tagline")}</small>
          </span>
        </Link>
        <div className="header-actions">
          <Link href="/search/" className="header-search-btn" aria-label={t("searchArticles")}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" strokeLinecap="round" />
            </svg>
            {t("search")}
          </Link>
          <label className="lang-switch">
            <span className="sr-only">{t("language")}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z" />
            </svg>
            <select value={lang} onChange={(e) => { setLang(e.target.value); setOpen(false); }} aria-label={t("language")}>
              {LANGS.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </label>
          <button className="nav-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
            {t("menu")}
          </button>
        </div>
      </div>
      <nav id="main-nav" className={open ? "main-nav open" : "main-nav"} aria-label="Main">
        <div className="container nav-inner">
          {NAV.map(navLink)}
          <span className="nav-group-label">{t("domains")}</span>
          {navLink({ href: "/domains/country/", key: "country" })}
          {navLink({ href: "/domains/individual/", key: "individual" })}
          {navLink({ href: "/domains/organization/", key: "organization" })}
          {NAV_AFTER.map(navLink)}
        </div>
        <div className="container category-strip">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}/`} onClick={() => setOpen(false)}
              className={isCurrent(`/categories/${c.slug}/`) ? "current" : undefined}>
              {t(CAT_KEYS[c.slug] + "_short")}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
