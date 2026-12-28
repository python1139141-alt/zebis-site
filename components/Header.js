"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CATEGORIES } from "../lib/data";

// Opaque compact header. Search lives in the hero (home) and /search page;
// the header only carries a Search button so there is no duplicate search box.
const NAV = [
  { href: "/", label: "Home" },
  { href: "/blog/", label: "Latest articles" },
  { href: "/categories/", label: "Categories" },
];
const NAV_AFTER = [
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const isCurrent = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const navLink = ({ href, label }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      className={isCurrent(href) ? "nav-link current" : "nav-link"}
      aria-current={isCurrent(href) ? "page" : undefined}
    >
      {label}
    </Link>
  );

  return (
    <header className="site-header">
      <div className="header-top container">
        <Link href="/" className="logo" aria-label="ZEBIS home">
          <span className="logo-mark" aria-hidden="true">Z</span>
          <span className="logo-text">
            ZEBIS
            <small>Impact Beyond Boundaries</small>
          </span>
        </Link>
        <div className="header-actions">
          <Link href="/search/" className="header-search-btn" aria-label="Search articles">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" strokeLinecap="round" />
            </svg>
            Search
          </Link>
          <button className="nav-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
            Menu
          </button>
        </div>
      </div>
      <nav id="main-nav" className={open ? "main-nav open" : "main-nav"} aria-label="Main">
        <div className="container nav-inner">
          {NAV.map(navLink)}
          <span className="nav-group-label">Domains</span>
          {navLink({ href: "/domains/country/", label: "Country" })}
          {navLink({ href: "/domains/individual/", label: "Individual" })}
          {navLink({ href: "/domains/organization/", label: "Organization" })}
          {NAV_AFTER.map(navLink)}
        </div>
        <div className="container category-strip">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}/`} onClick={() => setOpen(false)}
              className={isCurrent(`/categories/${c.slug}/`) ? "current" : undefined}>
              {c.short}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
