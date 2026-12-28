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
device. The player reads the article in the selected site language
(auto-translated text, matching voice: en-US / fr-FR / es-ES / ar-SA).
Studio-quality voices would need a paid text-to-speech service and are not
included in this prototype.

## Languages: write once, auto-translated (2026-12-28)

Four big languages: **English** (source/default), **Français**, **Español**,
**العربية**. Articles are written/published in English only; the rest is
automatic. Language switcher in the header; first visit auto-detects the
visitor's browser language, the choice is saved in localStorage and manual
switching overrides it. Arabic switches the whole layout to RTL with the
Noto Sans Arabic font.

How it works in this static prototype (`lib/i18n.js`):

- UI chrome (nav, headings, buttons, categories, domains, footer, dummy
  labels, voice player) uses a hand-written fr/es/ar dictionary, so
  design-critical text is exact and instant.
- The 14 dummy articles (titles, excerpts, tags and full body paragraphs),
  about-page paragraphs and chart strings are pre-translated into fr/es/ar
  in `lib/pretranslations.js`, so the demo visibly translates instantly with
  no network dependency (free translation APIs are rate-limited/blocked on
  some networks). The voice player reads the translated text in the
  selected language.
- Any other/new text is auto-translated in the browser via a free no-key
  API (MyMemory, with the Google Translate endpoint as backup), chunked
  under the ~500-character limit, batched, and cached in memory +
  localStorage. If the API is rate-limited or down, the English text stays
  visible — the page never breaks.

**Production:** move content translation to publish time — when an article
is published, translate it once on the server with a paid quality service
(e.g. DeepL/Google Cloud Translation), store the fr/es/ar versions, and
serve ready pages. That gives better quality, SEO-friendly language URLs,
and no per-visitor API limits. Budget for that service in the client terms.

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
