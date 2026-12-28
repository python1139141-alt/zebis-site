"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, CAT_KEYS } from "../lib/data";
import { LANGS, useLang } from "../lib/i18n";

// Opaque compact header, one tidy row on mobile: real ZEBIS logo,
// compact language pill, menu button. Search lives in the hero (home),
// the /search page and inside the mobile menu panel.
const NAV = [
  { href: "/", key: "home" },
  { href: "/blog/", key: "latest" },
  { href: "/categories/", key: "categories" },
];
const NAV_AFTER = [
  { href: "/about/", key: "about" },
  { href: "/contact/", key: "contact" },
];
const LANG_SHORT = { en: "EN", fr: "FR", es: "ES", ar: "AR" };
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { lang, setLang, t } = useLang();
  const pathname = usePathname() || "/";
  const headerRef = useRef(null);
  const isCurrent = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close panels on outside tap / Escape.
  useEffect(() => {
    if (!open && !langOpen) return;
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpen(false);
        setLangOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, langOpen]);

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
    <header className="site-header" ref={headerRef}>
      <div className="header-top container">
        <Link href="/" className="logo" aria-label="ZEBIS home" onClick={() => setOpen(false)}>
          <Image
            src={`${BASE}/images/zebis-logo.jpg`}
            alt="ZEBIS — Impact Beyond Boundaries"
            width={1000}
            height={518}
            className="logo-img"
            priority
          />
        </Link>
        <div className="header-actions">
          <Link href="/search/" className="header-search-btn" aria-label={t("searchArticles")}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" strokeLinecap="round" />
            </svg>
            <span>{t("search")}</span>
          </Link>

          <div className="lang-menu">
            <button
              type="button"
              className="lang-btn"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t("language")}
              onClick={() => { setLangOpen(!langOpen); setOpen(false); }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z" />
              </svg>
              <span>{LANG_SHORT[lang] || "EN"}</span>
              <svg className={langOpen ? "chev open" : "chev"} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" aria-hidden="true">
                <path d="m5 9 7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {langOpen ? (
              <ul className="lang-panel" role="listbox" aria-label={t("language")}>
                {LANGS.map((l) => (
                  <li key={l.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={lang === l.code}
                      className={lang === l.code ? "lang-option selected" : "lang-option"}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                    >
                      <span className="lang-option-name">{l.name}</span>
                      <span className="lang-option-code">{LANG_SHORT[l.code]}</span>
                      {lang === l.code ? (
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                          <path d="m4 12.5 5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        <span className="lang-check-space" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <button
            type="button"
            className={open ? "nav-toggle is-open" : "nav-toggle"}
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label={t("menu")}
            onClick={() => { setOpen(!open); setLangOpen(false); }}
          >
            <span className="burger" aria-hidden="true"><span /><span /><span /></span>
            <span className="nav-toggle-text">{t("menu")}</span>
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
          <Link href="/search/" onClick={() => setOpen(false)} className="nav-link nav-search-link">
            {t("searchArticles")}
          </Link>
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
