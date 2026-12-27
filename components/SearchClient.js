"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ArticleCard from "./ArticleCard";
import { ARTICLES, categoryBySlug } from "../lib/data";

export default function SearchClient() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ARTICLES;
    return ARTICLES.filter((a) => {
      const haystack = [
        a.title,
        a.excerpt,
        categoryBySlug(a.category)?.name || "",
        a.domain,
        ...a.tags,
      ]
        .join(" ")
        .toLowerCase();
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [query]);

  return (
    <>
      <form className="search-page-form" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="sr-only" htmlFor="search-q">
          Search articles
        </label>
        <input
          id="search-q"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by topic, category or keyword"
        />
      </form>
      <p className="result-count" aria-live="polite">
        {results.length} {results.length === 1 ? "article" : "articles"}
        {query.trim() ? ` for “${query.trim()}”` : ""} — all dummy content in
        this prototype.
      </p>
      {results.length ? (
        <div className="card-grid">
          {results.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      ) : (
        <p className="empty-note">
          No articles match that search. Try a shorter word, for example
          “water”, “school” or “jobs”.
        </p>
      )}
    </>
  );
}
