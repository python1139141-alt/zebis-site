"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIES } from "../lib/data";
import SearchForm from "./SearchForm";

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
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <header className={scrolled ? "site-header scrolled" : "site-header"}>
      <div className="header-top container">
        <Link href="/" className="logo" aria-label="ZEBIS home">
          <span className="logo-mark" aria-hidden="true">Z</span>
          <span className="logo-text">
            ZEBIS
            <small>Impact Beyond Boundaries</small>
          </span>
        </Link>
        <SearchForm className="header-search" inputId="header-q" placeholder="Search topics, e.g. clean water" />
        <button className="nav-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <span className="nav-toggle-bars" aria-hidden="true"><span /><span /><span /></span>
          Menu
        </button>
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
