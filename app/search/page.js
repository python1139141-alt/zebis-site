import { Suspense } from "react";
import Link from "next/link";
import SearchClient from "../../components/SearchClient";

export const metadata = {
  title: "Search",
  description: "Search ZEBIS articles by topic, category or keyword.",
};

export default function SearchPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs"><Link href="/">Home</Link> / Search</p>
        <h1>Search articles</h1>
      </div>
      <section className="section" style={{ borderTop: "none", paddingTop: 16 }}>
        <Suspense fallback={<p className="result-count">Loading search…</p>}>
          <SearchClient />
        </Suspense>
      </section>
    </div>
  );
}
