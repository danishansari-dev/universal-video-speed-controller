# Complete Website SEO Checklist

A comprehensive, end-to-end SEO checklist covering technical foundations, on-page optimization, structured data, content strategy, off-page authority, international/local SEO, AI search readiness (GEO/AEO), and ongoing monitoring.

> Use this checklist when launching a new website, auditing an existing site, or maintaining static/marketing pages.

---

## Table of Contents

1. [Domain, Security & Pre-Launch Hygiene](#1-domain-security--pre-launch-hygiene)
2. [Crawlability & Indexation](#2-crawlability--indexation)
3. [Site Architecture & URL Structure](#3-site-architecture--url-structure)
4. [Core Web Vitals & Performance](#4-core-web-vitals--performance)
5. [Mobile-First & Accessibility](#5-mobile-first--accessibility)
6. [On-Page SEO](#6-on-page-seo)
7. [Media, Image & Video SEO](#7-media-image--video-seo)
8. [Structured Data (Schema.org JSON-LD)](#8-structured-data-schemaorg-json-ld)
9. [Keyword Strategy, Intent & Cannibalization Prevention](#9-keyword-strategy-intent--cannibalization-prevention)
10. [Content Quality & E-E-A-T](#10-content-quality--e-e-a-t)
11. [Off-Page SEO & Link Authority](#11-off-page-seo--link-authority)
12. [International & Multilingual SEO](#12-international--multilingual-seo)
13. [Local SEO](#13-local-seo)
14. [AI Search (GEO / AEO) & SERP Features](#14-ai-search-geo--aeo--serp-features)
15. [Analytics, Verification & Ongoing Monitoring](#15-analytics-verification--ongoing-monitoring)

---

## 1. Domain, Security & Pre-Launch Hygiene

- [ ] **Enforce HTTPS sitewide:** Valid TLS/SSL certificate installed with zero mixed-content warnings (`http://` assets loaded on `https://` pages).
- [ ] **Enable HSTS:** Configure `Strict-Transport-Security` header once HTTPS is verified everywhere.
- [ ] **Standardize canonical host:** Pick one primary host (`https://example.com` or `https://www.example.com`) and `301` redirect all `http://` and non-preferred host variants to it.
- [ ] **Standardize trailing slashes:** Pick one convention (`/page` or `/page/`, or `/page.html` for static hosts) and `301` redirect alternatives so both versions are never indexed separately.
- [ ] **Block staging/dev environments:** Protect preview/staging URLs with HTTP auth or `X-Robots-Tag: noindex, nofollow` (not just `robots.txt`, which does not prevent URL-only indexing if linked externally).
- [ ] **Remove accidental production `noindex`:** Verify production templates do not contain `<meta name="robots" content="noindex">` or `X-Robots-Tag: noindex`.
- [ ] **Custom `404` & `500` error pages:** Return true `404`/`410` HTTP status codes for missing pages (avoid "soft 404s" that return `200 OK` on an error page) and provide helpful navigation back to key pages.
- [ ] **Essential trust & legal pages present:** Publish accessible **About**, **Contact**, **Privacy Policy**, and **Terms of Service** pages linked from the footer.

---

## 2. Crawlability & Indexation

### `robots.txt`
- [ ] Accessible at `https://yourdomain.com/robots.txt` returning HTTP `200 OK`.
- [ ] Allows crawling of critical CSS, JavaScript, fonts, and image assets needed to render the page.
- [ ] Blocks only intentional non-indexable areas (e.g., `/admin/`, `/cart/`, `/checkout/`, internal search results `?s=`, or faceted filter parameters).
- [ ] Explicitly declares the full XML sitemap URL:
  ```text
  User-agent: *
  Allow: /

  Sitemap: https://yourdomain.com/sitemap.xml
  ```
- [ ] Do **not** use `robots.txt` `Disallow` to de-index an already indexed URL—use `<meta name="robots" content="noindex">` (and allow crawling so bots can see the tag) or `301` redirect it.

### XML Sitemap (`sitemap.xml`)
- [ ] Accessible at `/sitemap.xml` (valid XML UTF-8 format, `< 50,000` URLs and `< 50MB` uncompressed per sitemap file; use a sitemap index if larger).
- [ ] Contains **only** canonical, indexable `200 OK` URLs (exclude `3xx` redirects, `4xx`/`5xx` errors, `noindex` pages, and non-canonical duplicates).
- [ ] `<lastmod>` reflects real, meaningful content updates (ISO 8601 format, e.g., `2026-12-04`)—do not fake daily timestamps.
- [ ] Sitemap submitted in Google Search Console and Bing Webmaster Tools.
- [ ] Index coverage ratio checked regularly (`Indexed URLs / Submitted Sitemap URLs`).

### Canonical Tags & Duplication Control
- [ ] Every indexable page includes a **self-referencing canonical tag**:
  ```html
  <link rel="canonical" href="https://yourdomain.com/target-page" />
  ```
- [ ] Canonical URLs are absolute (including `https://`), lowercase, and match the exact preferred trailing-slash/extension convention.
- [ ] Query-parameter variants (`?utm_source=...`, `?ref=...`, `?sort=...`) canonicalize to the clean base URL.
- [ ] Avoid pointing `rel="canonical"` to a `301` redirect or `404` URL.
- [ ] Pagination uses self-referencing canonicals on each page (`/blog/page/2/` canonicalizes to `/blog/page/2/`, not page 1) with clean `<a href>` links so crawlers can reach deeper items.

### JavaScript Rendering & Crawl Budget
- [ ] Critical text, headings, `<title>`, meta tags, canonical tags, JSON-LD schema, and primary `<a href>` links are present in the initial server HTML (SSR/SSG/pre-rendered) rather than injected solely client-side.
- [ ] Use standard `<a href="...">` elements for crawlable navigation instead of `onclick` JavaScript handlers or `<button>` links.
- [ ] Eliminate crawl waste (infinite calendar traps, session IDs in URLs, unbounded facet combinations, thin tag archives).

---

## 3. Site Architecture & URL Structure

- [ ] **Clean, readable URLs:** Short, descriptive, lowercase, hyphen-separated slugs containing the core topic (e.g., `/youtube-speed-controller` instead of `/p?id=482&cat=2`).
- [ ] **Flat click depth:** Key money pages and pillar content are reachable within **3 clicks or fewer** from the homepage.
- [ ] **Zero orphan pages:** Every indexable page has at least 1–3 relevant internal links pointing to it from crawlable pages.
- [ ] **Logical hierarchy:** Folders/URL paths mirror topical structure (`/guides/topic/subtopic`), matching breadcrumb trails.
- [ ] **Zero broken internal links:** Audit and fix all internal `404`, `500`, and `3xx` links (update internal links directly to final destination URLs rather than relying on redirects).
- [ ] **No redirect chains or loops:** Keep redirects strictly 1 hop (`A -> B`, never `A -> B -> C`).

---

## 4. Core Web Vitals & Performance

Monitor both **Lab Data** (Lighthouse / WebPageTest) and **Field Data** (CrUX / Google Search Console Core Web Vitals report):

| Metric | Target ("Good") | What It Measures |
| --- | --- | --- |
| **LCP** (Largest Contentful Paint) | `< 2.5s` | Loading performance of main hero/content element |
| **INP** (Interaction to Next Paint) | `< 200ms` | Responsiveness across all user interactions |
| **CLS** (Cumulative Layout Shift) | `< 0.1` | Visual stability during page load |
| **TTFB** (Time to First Byte) | `< 800ms` | Server/CDN response latency |

- [ ] **Optimize LCP:**
  - Serve hero images in modern formats (`WebP`/`AVIF`), properly sized, with `fetchpriority="high"`.
  - Never apply `loading="lazy"` to the above-the-fold LCP image.
  - Inline critical above-the-fold CSS; defer non-critical CSS.
  - Preload critical fonts and hero resources (`<link rel="preload" ...>`).
- [ ] **Optimize INP:**
  - Break up long JavaScript tasks (`> 50ms`), defer non-essential third-party scripts (analytics, chat widgets, embeds), and avoid heavy synchronous DOM work on input handlers.
- [ ] **Eliminate CLS:**
  - Always set explicit `width` and `height` (or CSS `aspect-ratio`) on `<img>`, `<video>`, `<iframe>`, and ad/embed containers.
  - Use `font-display: swap` (or `optional`) and fallback metric-matched fonts to minimize font-swap reflow.
  - Never inject banners, cookie bars, or dynamic content above existing visible content after paint without reserved space.
- [ ] **Asset & Network Efficiency:**
  - Enable Brotli or Gzip text compression for HTML, CSS, JS, SVG, and JSON.
  - Minify CSS and JavaScript bundles; remove unused CSS/JS.
  - Set long-lived `Cache-Control` headers for immutable static assets and serve through a CDN.

---

## 5. Mobile-First & Accessibility

Google indexes and ranks predominantly using the **mobile smartphone crawler**.

- [ ] **Viewport configured:** `<meta name="viewport" content="width=device-width, initial-scale=1">` on every page.
- [ ] **Content parity:** Mobile version contains the same primary text, structured data, meta tags, and internal links as desktop (no hidden desktop-only copy or stripped mobile navigation).
- [ ] **Readable typography:** Base body font size `>= 16px`, comfortable line-height (`1.5+`), and high color contrast (`>= 4.5:1` for normal text, `>= 3:1` for large text).
- [ ] **Touch-friendly targets:** Interactive buttons/links are at least `44x44px` (or `48x48dp`) with adequate spacing to avoid accidental taps.
- [ ] **No horizontal scrolling:** Content fits cleanly within `320px–390px` mobile viewports.
- [ ] **No intrusive interstitials:** Avoid full-screen popups immediately blocking main content on mobile landing.
- [ ] **Semantic HTML & ARIA:** Use `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, and `<footer>`, with keyboard-accessible focus states and descriptive link text (avoid generic "click here" or "read more").

---

## 6. On-Page SEO

### Title Tags (`<title>`)
- [ ] Unique on every indexable page.
- [ ] **50–60 characters** (under ~580px width) to avoid truncation in SERPs.
- [ ] Primary keyword placed near the front; brand name placed at the end (e.g., `Primary Keyword - Benefit | Brand`).
- [ ] Written for high CTR—clear value proposition, accurate to page content, no keyword stuffing.

### Meta Descriptions (`<meta name="description">`)
- [ ] Unique on every indexable page.
- [ ] **140–160 characters** summarizing the page value with a natural call to action.
- [ ] Includes primary/secondary keywords naturally (search engines bold matching query terms in SERPs).

### Social Sharing Meta Tags (Open Graph & Twitter/X)
- [ ] `og:title`, `og:description`, `og:type`, `og:url`, `og:site_name`, and `og:image` configured.
- [ ] `og:image` uses a dedicated `1200x630px` image (`< 5MB`, high contrast, readable on mobile previews).
- [ ] `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`, and `twitter:image` set.

### Heading Hierarchy (`<h1>`–`<h6>`)
- [ ] Exactly **one `<h1>`** per page reflecting the primary topic and matching user search intent.
- [ ] `<h1>` aligns with (but does not have to be identical to) the `<title>` tag.
- [ ] Sequential heading levels (`<h2>` -> `<h3>` -> `<h4>`) without skipping levels for styling purposes.
- [ ] Subheadings incorporate secondary keywords, long-tail variations, and real user questions.

### Copy & Keyword Placement
- [ ] Primary keyword appears naturally in the **first 100 words** and throughout the content where contextually relevant.
- [ ] Covers related semantic subtopics/entities thoroughly so the page answers the full user journey.
- [ ] Short, scannable paragraphs (2–4 lines), bullet lists, callouts, and comparison tables for readability.

### Internal & External Linking
- [ ] Every page links contextually to relevant related pages using descriptive, natural anchor text.
- [ ] High-authority pages (homepage, top blog posts) pass internal link equity down to priority commercial/product pages.
- [ ] External links point to credible, primary sources (`rel="noopener"` for `target="_blank"`, `rel="nofollow sponsored"` for paid/affiliate links, `rel="ugc"` for user-generated links).

---

## 7. Media, Image & Video SEO

### Images
- [ ] **Descriptive filenames:** Use readable, keyword-relevant filenames (`video-speed-overlay-ui.webp`, not `screenshot1.png`).
- [ ] **Meaningful `alt` attributes:** Describe what the image shows concisely (under ~125 chars) for screen readers and Google Images; leave decorative icons with empty `alt=""`.
- [ ] **Modern formats & compression:** Serve `WebP` or `AVIF` (fallback where needed) compressed to minimal byte size without visible artifacts (aim `< 100KB` where possible).
- [ ] **Responsive images:** Use `srcset` and `sizes` so mobile devices do not download desktop-sized hero images.
- [ ] **Prevent layout shift:** Include `width` and `height` attributes on all `<img>` tags.
- [ ] **Lazy loading:** Apply `loading="lazy"` on below-the-fold images only.

### Video & Audio
- [ ] Embed videos on dedicated, indexable pages where video is the primary focus if targeting video search results.
- [ ] Provide text transcripts, captions, and descriptive titles/thumbnails.
- [ ] Add `VideoObject` JSON-LD schema with `name`, `description`, `thumbnailUrl`, `uploadDate`, `duration`, and `contentUrl`/`embedUrl`.

---

## 8. Structured Data (Schema.org JSON-LD)

- [ ] Use **JSON-LD** format inside `<script type="application/ld+json">`.
- [ ] All schema values accurately reflect **visible content on the page** (never mark up hidden or misleading claims).
- [ ] Implement core site-wide and page-specific types where applicable:
  - `Organization` / `Person` (logo, name, `url`, `sameAs` social/authority links, contact info)
  - `WebSite` (site name, URL, optional `SearchAction`)
  - `BreadcrumbList` (matching visible breadcrumb trail)
  - `SoftwareApplication` / `WebApplication` (for browser extensions/SaaS/tools: `operatingSystem`, `applicationCategory`, `offers`)
  - `Article` / `BlogPosting` (`headline`, `author` linked to Person entity, `datePublished`, `dateModified`, `image`)
  - `Product` (`name`, `image`, `description`, `offers` with `price`, `priceCurrency`, `availability`, `aggregateRating` if genuine reviews exist)
  - `FAQPage` (for eligible Q&A content—ensure questions/answers are visible on-page)
  - `HowTo` / `VideoObject` / `LocalBusiness` where relevant
- [ ] Test every template with [Google Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/) with zero errors.

---

## 9. Keyword Strategy, Intent & Cannibalization Prevention

### Search Intent Alignment
- [ ] Map every target keyword to its dominant SERP intent:
  - **Informational:** How-tos, guides, definitions, tutorials
  - **Commercial Investigation:** Comparisons, "best X for Y", reviews, alternatives
  - **Transactional:** Landing pages, download/install pages, pricing, product pages
  - **Navigational:** Brand, feature-specific, support/changelog pages
- [ ] Inspect the live top-10 SERP before writing—match the dominant page format (e.g., interactive tool vs. long-form guide vs. comparison table).

### Topic Clusters (Hub & Spoke)
- [ ] Build **Pillar Pages** targeting broad core terms, linked bidirectionally with focused **Cluster / Satellite Pages** targeting specific use cases and long-tail queries.
- [ ] Each page has **one distinct role** in the cluster.

### Cannibalization Prevention (Mandatory Audit)
- [ ] Audit Google Search Console (`Performance > Search Results`, comparing `Queries` vs. `Pages`) before creating or rewriting pages.
- [ ] **One primary keyword owner per site:** Two pages must never target the exact same primary keyword in `<title>` and `<h1>`.
- [ ] Check homepage vs. dedicated landing pages: ensure the homepage links out to dedicated sub-pages with clear anchor text instead of competing for their exact long-tail keywords.
- [ ] Resolve active cannibalization (two URLs splitting impressions/clicks in positions 1–20) by:
  1. Consolidating & `301` redirecting the weaker page into the stronger owner, **or**
  2. Re-scoping the secondary page to a distinct intent/modifier and linking it back to the owner page.

---

## 10. Content Quality & E-E-A-T

Demonstrate **Experience, Expertise, Authoritativeness, and Trustworthiness**:

- [ ] **First-hand Experience:** Include real screenshots, original workflows, code/usage examples, benchmarks, or test outcomes rather than generic rewritten summaries.
- [ ] **Author Attribution & Credentials:** Show real author names, bios, roles, and links to author profile pages or verified external profiles (`LinkedIn`, `GitHub`, etc.).
- [ ] **Editorial Transparency:** Display accurate `Published` and `Last Updated` dates; cite primary data sources and documentation.
- [ ] **Zero Thin or Doorway Pages:** Every landing page (including programmatic or feature-variant pages) must provide unique, substantive value—avoid swapping only a keyword across duplicate templates.
- [ ] **Regular Content Maintenance:**
  - Refresh decaying pages (declining CTR/impressions) every 6–12 months.
  - Prune, merge, or `noindex` obsolete pages with zero traffic, zero links, and no strategic value.

---

## 11. Off-Page SEO & Link Authority

- [ ] **Linkable Assets:** Create resources people naturally cite (free calculators/tools, open-source projects, interactive demos, original benchmarks/studies, definitive checklists).
- [ ] **Digital PR & Directories:** Submit to reputable product/extension directories (e.g., Chrome Web Store, Firefox Add-ons, Product Hunt, AlternativeTo, GitHub Awesome lists, niche industry roundups).
- [ ] **Unlinked Brand Mentions:** Monitor brand/product mentions and politely request clickable source links where appropriate.
- [ ] **Broken Backlink Reclamation:** Check backlinks pointing to `404` URLs on your domain (via GSC Links report or Ahrefs/Semrush) and `301` redirect them to the closest relevant live page.
- [ ] **Anchor Text Naturalness:** Maintain an organic, varied backlink anchor profile (branded, URL, generic, and natural partial-match—avoid artificial exact-match anchor schemes).
- [ ] **Avoid Black-Hat Tactics:** Never buy bulk PBN links, participate in link farms/exchanges, or use automated comment/profile spam.

---

## 12. International & Multilingual SEO

*(Skip if the site targets a single language and region.)*

- [ ] **Dedicated URLs per language/region:** Use subdirectories (`/en/`, `/es/`), subdomains (`es.example.com`), or ccTLDs (`example.es`)—never serve multiple languages on the same URL via cookies or client-side JS translation alone without distinct indexable URLs.
- [ ] **HTML `lang` attribute:** Set `<html lang="en">` (or exact ISO language/region code) dynamically per language version.
- [ ] **Reciprocal `hreflang` implementation:** Every language variant must declare the complete set of alternate URLs (including a self-referencing tag and `x-default`):
  ```html
  <link rel="alternate" hreflang="en" href="https://yourdomain.com/en/page" />
  <link rel="alternate" hreflang="es" href="https://yourdomain.com/es/page" />
  <link rel="alternate" hreflang="x-default" href="https://yourdomain.com/en/page" />
  ```
- [ ] **Reciprocity verified:** If Page A links to Page B via `hreflang`, Page B must link back to Page A, and both must return `200 OK` canonical URLs.
- [ ] **True localization:** Translate `<title>`, `<meta name="description">`, headings, `alt` text, schema text, and internal link paths—not just body paragraphs.

---

## 13. Local SEO

*(Skip if the business has no physical location or local service area.)*

- [ ] **Google Business Profile (GBP):** Claimed, verified, accurate primary & secondary categories, business hours, holiday hours, service list, high-res photos, and regular posts.
- [ ] **NAP Consistency:** Exact match of **Name, Address, and Phone Number** across website footer/contact page, schema, GBP, Apple Business Connect, Bing Places, and local directories.
- [ ] **Location / Service-Area Pages:** Dedicated pages for each physical branch or core service area with unique local proof (testimonials, directions, embedded map, local projects).
- [ ] **`LocalBusiness` Schema:** Include `address`, `geo` coordinates, `telephone`, `openingHoursSpecification`, and `areaServed`.
- [ ] **Review Management:** Actively collect authentic customer reviews and respond promptly to both positive and negative feedback.

---

## 14. AI Search (GEO / AEO) & SERP Features

Optimize for **Featured Snippets**, **People Also Ask (PAA)**, **Google AI Overviews**, and **AI answer engines** (ChatGPT Search, Perplexity, Claude):

- [ ] **Answer-First Structure:** Place clear, concise **40–60 word direct answers** immediately beneath question-based `<h2>`/`<h3>` headings before expanding into details.
- [ ] **Structured Formatting:** Use numbered steps for processes (`How to...`), bulleted lists for features/checklists, and clean HTML `<table>` comparisons (`X vs Y`).
- [ ] **Clear Entity Definitions:** Explicitly state *what* your product/brand is, *who* it is for, and *what problem* it solves in plain, factual language on the homepage and About page.
- [ ] **Entity Linking (`sameAs`):** Connect `Organization` / `SoftwareApplication` / `Person` schema to authoritative external profiles (GitHub, Chrome Web Store, Firefox Add-ons, LinkedIn, Crunchbase, Wikipedia/Wikidata).
- [ ] **AI Crawler Policy in `robots.txt`:** Explicitly verify your policy for search vs. training crawlers (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Google-Extended`, `GPTBot`, `ClaudeBot`) so search citations aren't unintentionally blocked.
- [ ] **Original Data & Specific Facts:** Publish verifiable specs, metrics, benchmarks, and clear pricing/licensing—AI engines prioritize authoritative, non-vague primary sources.

---

## 15. Analytics, Verification & Ongoing Monitoring

### Initial Setup
- [ ] **Google Search Console (GSC):** Verify via Domain DNS property (preferred) or HTML file/meta tag.
- [ ] **Bing Webmaster Tools:** Verify site (or import directly from GSC) to cover Bing, DuckDuckGo, Yahoo, and Copilot Search.
- [ ] **Privacy-friendly Web Analytics:** Set up GA4, Plausible, Umami, or Cloudflare Web Analytics; track key conversion events (install clicks, signups, form submissions).

### Ongoing Maintenance Cadence
- **Weekly / On Deploy:**
  - [ ] Check CI/staging deploys to confirm `robots.txt`, canonicals, `<title>`, meta descriptions, and sitemap URLs didn't regress.
  - [ ] Inspect GSC for sudden crawl errors, `5xx` spikes, or manual actions / security issues.
- **Monthly:**
  - [ ] Review GSC **Pages (Indexing)** report (`Discovered - currently not indexed`, `Crawled - currently not indexed`, `Duplicate without user-selected canonical`).
  - [ ] Check **Core Web Vitals** mobile & desktop field reports in GSC.
  - [ ] Identify **quick-win keywords** ranking in positions **4–20** with high impressions and optimize titles, internal links, and section depth.
- **Quarterly:**
  - [ ] Run a full site crawl (Screaming Frog, Sitebulb, or automated crawler) to catch broken links, redirect chains, missing `alt` text, duplicate titles, and orphan pages.
  - [ ] Conduct a **cannibalization & content decay audit**; refresh outdated pages and consolidate overlapping ones.
  - [ ] Review backlink growth, lost links (`404` targets), and competitor keyword/SERP shifts.

---

## Recommended Free Verification Tools

| Category | Tools |
| --- | --- |
| **Indexing & Search Data** | Google Search Console, Bing Webmaster Tools |
| **Performance & CWV** | PageSpeed Insights, Chrome DevTools Lighthouse, WebPageTest |
| **Structured Data** | Google Rich Results Test, Schema.org Validator |
| **Social Previews** | OpenGraph.xyz, Facebook Sharing Debugger, LinkedIn Post Inspector |
| **Crawling & Auditing** | Screaming Frog SEO Spider (free up to 500 URLs), Lighthouse CI |
