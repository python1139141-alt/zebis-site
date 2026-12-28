"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

// Client-side search submit so the /zebis-site basePath on GitHub Pages
// is respected (a plain form action="/search/" would escape the subpath).
export default function SearchForm({ className, inputId, placeholder }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form
      className={className}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(q.trim() ? `/search/?q=${encodeURIComponent(q.trim())}` : "/search/");
      }}
    >
      <label className="sr-only" htmlFor={inputId}>
        Search articles
      </label>
      <input
        id={inputId}
        name="q"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
      />
      <button type="submit">Search</button>
    </form>
  );
}
