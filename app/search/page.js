import { Suspense } from "react";
import Link from "next/link";
import SearchClient from "../../components/SearchClient";
import { T } from "../../lib/i18n";

export const metadata = {
  title: "Search",
  description: "Search ZEBIS articles by topic, category or keyword.",
};

export default function SearchPage() {
  return (
    <div className="container">
      <div className="page-head">
        <p className="breadcrumbs"><Link href="/"><T k="home" /></Link> / <T k="search" /></p>
        <h1><T k="searchArticles" /></h1>
      </div>
      <section className="section" style={{ borderTop: "none", paddingTop: 16 }}>
        <Suspense fallback={<p className="result-count"><T k="loadingSearch" /></p>}>
          <SearchClient />
        </Suspense>
      </section>
    </div>
  );
}
