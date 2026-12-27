import { ARTICLES, CATEGORIES, DOMAINS, SITE } from "../lib/data";

export const dynamic = "force-static";

export default function sitemap() {
  const staticPages = ["", "/about/", "/blog/", "/categories/", "/contact/", "/search/"].map(
    (path) => ({ url: `${SITE.url}${path}`, changeFrequency: "weekly", priority: path === "" ? 1 : 0.7 })
  );
  const categoryPages = CATEGORIES.map((c) => ({
    url: `${SITE.url}/categories/${c.slug}/`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));
  const domainPages = DOMAINS.map((d) => ({
    url: `${SITE.url}/domains/${d.slug}/`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));
  const articlePages = ARTICLES.map((a) => ({
    url: `${SITE.url}/blog/${a.slug}/`,
    lastModified: a.date,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...staticPages, ...categoryPages, ...domainPages, ...articlePages];
}
