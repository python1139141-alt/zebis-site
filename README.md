# ZEBIS website prototype

A static Next.js prototype for ZEBIS ("Impact Beyond Boundaries"), a
non-profit initiative covering health, education, social justice,
environment, sustainable communities, economic growth and gender equality,
across three domains: country, individual and organization.

**This is a design prototype.** All 14 articles are dummy content, marked
"Dummy content" on every card and article page. The chart on the home page
uses dummy figures. Nothing here is published research, and the contact
form does not send anywhere yet. Real content, checked sources, final
contact details and payment terms are still pending.

## Design

Statista-style editorial layout: white background, black text, deep blue
(`#0B4F8C`) and green (`#149A6C`) accents only, thin divider lines, small
category labels, plain CSS (no UI kit). Article covers are inline SVG
panels generated in code — no external or copyrighted images.

## Run it

```bash
npm install
npm run dev      # local development at http://localhost:3000
npm run build    # production build; static export goes to out/
```

The build is a fully static export (`output: "export"` in
`next.config.mjs`), so the `out/` folder can be hosted on any static host.

## Where to edit content

Everything readable lives in one file: **`lib/data.js`**

- `CATEGORIES` — the 7 categories (name, description, accent colour)
- `DOMAINS` — country, individual, organization
- `ARTICLES` — title, excerpt, category, domain, date, reading time,
  tags/keywords and body paragraphs for each article
- `DUMMY_CHART` — the home-page insights chart figures (dummy data)

Add an article by copying an existing entry in `ARTICLES` and changing the
fields. Its page, category listing, domain listing, search result, related
articles and sitemap entry are generated automatically at build time.

Pages live in `app/` (home, `categories/`, `blog/`, `domains/`, `about/`,
`search/`, `contact/`), shared pieces in `components/`, and all styling in
`app/globals.css`.

## Listen / voice feature

Every article page has a Listen button using the browser's built-in Web
Speech API (`speechSynthesis`) — play, pause, resume, stop, speed control
and a voice-language selector (English, Urdu, Hindi, Arabic). There are no
audio files and no server cost: the voice comes from the visitor's own
device or browser, so quality and available languages depend on that
device. Selecting a language changes the voice used; it does **not**
translate the article text. Natural multi-language audio (translation plus
studio-quality voices) would need a paid text-to-speech service and is not
included in this prototype.

## Status

- Prototype only — not deployed, not connected to zebis.org
- Dummy articles and dummy chart data throughout
- Contact form is layout-only
- Real content, sources, hosting/domain setup and payment terms pending

## Design v2 (2026-12-28)
Light blue main colour scheme (#DCEFFF bands, #0A7CC4 buttons, green accent,
black text), dummy photographs in `public/images/` (free-license Unsplash,
labelled "Dummy picture" on the site), pill buttons for domains/categories,
pretty listen player. `next.config.mjs` sets `basePath: "/zebis-site"` for
GitHub Pages — remove it (and the env var) when moving to zebis.org.
