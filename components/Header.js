"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES } from "../lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-top container">
        <Link href="/" className="logo" aria-label="ZEBIS home">
          <span className="logo-mark" aria-hidden="true">
            Z
          </span>
          <span className="logo-text">
            ZEBIS
            <small>Impact Beyond Boundaries</small>
          </span>
        </Link>
        <form className="header-search" action="/search/" method="get" role="search">
          <label className="sr-only" htmlFor="header-q">
            Search articles
          </label>
          <input id="header-q" name="q" type="search" placeholder="Search topics, e.g. clean water" />
          <button type="submit">Search</button>
        </form>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
      </div>
      <nav id="main-nav" className={open ? "main-nav open" : "main-nav"} aria-label="Main">
        <div className="container nav-inner">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/blog/" onClick={() => setOpen(false)}>Latest articles</Link>
          <Link href="/categories/" onClick={() => setOpen(false)}>Categories</Link>
          <span className="nav-group-label">Domains</span>
          <Link href="/domains/country/" onClick={() => setOpen(false)}>Country</Link>
          <Link href="/domains/individual/" onClick={() => setOpen(false)}>Individual</Link>
          <Link href="/domains/organization/" onClick={() => setOpen(false)}>Organization</Link>
          <Link href="/about/" onClick={() => setOpen(false)}>About</Link>
          <Link href="/contact/" onClick={() => setOpen(false)}>Contact</Link>
        </div>
        <div className="container category-strip">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}/`} onClick={() => setOpen(false)}>
              {c.short}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
