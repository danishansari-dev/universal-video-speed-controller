# Complete SEO Checklist for Any Website (2026)

A reusable SEO checklist for business websites, portfolios, SaaS
products, e-commerce stores, blogs, landing pages, and websites built
with React, Vite, Next.js, WordPress, or Shopify.

> **Important:** Completing this checklist establishes a sound SEO
> foundation. It does not guarantee rankings. Indexing, rankings, and
> organic conversions are different outcomes.

## How to use this checklist

-   Work through the phases in order.
-   Mark each task complete only after verifying it.
-   Record the page, issue, owner, and date for anything that needs
    follow-up.
-   Adapt optional tasks to the website type and target market.
-   Re-audit after redesigns, migrations, major releases, and changes to
    URL structure.

## SpeedMint Project Audit Log (Updated: 2026-12-04)

-   **Website & Hosting (`https://speedmint.vercel.app/`):** Live on Vercel Edge CDN with valid SSL, HSTS, Brotli (`br`) compression, HTTP-to-HTTPS `308` redirect, HTTP `200` verified across all `11` sitemap URLs, and HTTP `404` on missing paths. *(Follow-up: optional custom domain; optional footer `<h4>` heading order tweak for Accessibility `100`.)*
-   **PageSpeed & Rich Results (`2026-12-04`):** Post-deploy PageSpeed Insights scored **100** Perf, **98** Accessibility, **96** Best Practices, **100** SEO on Desktop (`FCP 0.4s`, `LCP 0.7s`, `CLS 0`) and **93** Perf, **98** Accessibility, **96** Best Practices, **100** SEO on Mobile (`FCP 1.5s`, `LCP 3.2s`, `CLS 0.003`). Google Rich Results Test validated `SoftwareApplication` with `0` errors (`1` optional `aggregateRating` notice).
-   **Google Search Console:** Verified via `google4ae56450bd2445c4.html`; `sitemap.xml` (`11` URLs, `Success` Dec 4, 2026); **linked to GA4 (`SpeedMint Website`)**. *(Follow-up: URL Inspection hit daily quota limit—retry inspection/indexing tomorrow.)*
-   **Bing Webmaster Tools:** Verified via `BingSiteAuth.xml` + `msvalidate.01` under your Bing Webmaster Microsoft session; `sitemap.xml` crawled `Success` (`11` URLs), URL Submission completed, and Site Scan started. *(Note: the separate Google OAuth Bing session did not list `speedmint.vercel.app`.)*
-   **Google Tag Manager & GA4 (`GTM-WGCMWJMH` / `G-9WBGHLVV7H`):** `GTM-WGCMWJMH` installed on all `13` HTML pages, `speedmint.vercel.app` added to Monitored domains, and live tag detection verified (`200 OK`). Created GA4 property `SpeedMint Website` (`567429261`, stream `16479605863`, **`G-9WBGHLVV7H`**), published **`GA4 - SpeedMint Website`** on `Initialization - All Pages` in **GTM Version 3 (Live)**, and linked **Search Console <-> GA4**.
-   **Chrome Web Store (`gjinmpjidodkbcgooeldokolkgejcfcp`):** Updated `v0.3.2` English + all `9` localized descriptions (`zh-CN`, `zh-TW`, `fr`, `de`, `hi`, `it`, `ja`, `ko`, `es`), set Category to `Tools`, aligned `website/privacy.html` with `User activity`, and submitted for review (**Status: Pending review**).
-   **Opera Add-ons (`ljbldngbnfclbhjpmgimpoddoaekoald`):** Fixed POSIX ZIP packaging (`scripts/build-extension.js`), uploaded `v0.3.2` (`package/310120`), `64x64` icon, top `3` screenshots, all `11` localized descriptions (`en` + `10` locales), submitted for moderation (`Awaiting moderation`), and linked `https://addons.opera.com/en/extensions/details/speedmint-video-speed-controller/` across `website/`.

------------------------------------------------------------------------

# 1. Technical SEO Foundation

## Domain, HTTPS, and URL configuration

-   [ ] Configure the custom domain.
-   [x] Install and verify a valid SSL certificate.
-   [x] Redirect HTTP to HTTPS.
-   [x] Choose a preferred hostname: `www` or non-`www`.
-   [ ] Redirect the non-preferred hostname to the preferred hostname.
-   [x] Establish a consistent trailing-slash policy.
-   [x] Ensure URLs use lowercase consistently.
-   [x] Use hyphens to separate words in URLs.
-   [x] Remove unnecessary URL parameters where possible.
-   [x] Ensure every important page returns the correct HTTP status
    code.
-   [ ] Use `301` redirects for permanently moved URLs.
-   [ ] Audit temporary (`302`) redirects and convert permanent moves to
    `301` redirects.
-   [ ] Avoid redirect chains and redirect loops.
-   [ ] Find and fix crawl errors (`4xx`/`5xx` responses, server
    timeouts, blocked resources).
-   [x] Fix insecure HTTP links and mixed-content references on HTTPS
    pages.
-   [x] Create a useful custom 404 page that returns HTTP 404.
-   [x] Ensure important public pages do not require authentication.
-   [ ] Keep staging and development environments out of search results.

## Essential SEO files

-   [x] Create `/robots.txt`.
-   [x] Create an XML sitemap, usually `/sitemap.xml`.
-   [ ] Create a sitemap index if the site needs multiple sitemap files.
-   [x] Reference the sitemap in `robots.txt`.
-   [x] Include only canonical, indexable, successful URLs in XML
    sitemaps.
-   [x] Exclude redirected, broken, and `noindex` URLs from sitemaps.
-   [x] Keep sitemap `lastmod` values accurate.
-   [ ] Update sitemaps automatically when pages are added, removed, or
    materially updated.
-   [x] Verify that sitemap files return HTTP 200 and valid XML.
-   [x] Configure a favicon.
-   [ ] Install and configure an SEO plugin (if using a CMS such as
    WordPress or Shopify).
-   [ ] Add a web app manifest if the site is a progressive web app.
-   [ ] Consider `security.txt` if the organization needs a public
    vulnerability-reporting contact.
-   [ ] Treat `humans.txt` as optional, not an SEO requirement.

### Example `robots.txt`

``` txt
User-agent: *
Allow: /

Sitemap: https://example.com/sitemap.xml
```

This is only a starting point. Add disallow rules only when there is a
clear crawling reason. Do not block important CSS, JavaScript, or image
resources. `robots.txt` controls crawling; it is not a reliable way to
keep a URL out of Google's index. Use an appropriate `noindex` directive
when a page must not be indexed, and ensure crawlers can access the page
to see that directive.

### Example sitemap entry

``` xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/</loc>
    <lastmod>2026-12-02</lastmod>
  </url>
  <url>
    <loc>https://example.com/about</loc>
    <lastmod>2026-12-02</lastmod>
  </url>
</urlset>
```

Use the actual date of a meaningful page update. Do not change `lastmod`
every day simply to make a URL look fresh.

References: - [Google: Introduction to
robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro) -
[Google: Build and submit a
sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) -
[Sitemaps protocol](https://www.sitemaps.org/protocol.html)

------------------------------------------------------------------------

# 2. Search Engine Registration and Indexing

## Google Search Console

-   [x] Create or access a Google Search Console account.
-   [ ] Add the website as a Domain Property where possible.
-   [ ] Verify ownership using DNS TXT verification.
-   [x] Submit the XML sitemap.
-   [ ] Confirm that Google can fetch and process the sitemap.
-   [ ] Inspect the homepage with URL Inspection.
-   [ ] Inspect important landing pages and templates.
-   [ ] Check whether important URLs are indexable.
-   [ ] Request indexing for a small number of newly published or
    substantially updated important URLs when appropriate.
-   [ ] Review the Page Indexing report.
-   [ ] Investigate `Crawled - currently not indexed` URLs.
-   [ ] Investigate `Discovered - currently not indexed` URLs.
-   [ ] Review duplicate URL and canonicalization reports.
-   [ ] Check whether Google selected the intended canonical URL.
-   [ ] Review HTTPS issues.
-   [ ] Review Core Web Vitals.
-   [ ] Review Manual Actions.
-   [ ] Review Security Issues.
-   [ ] Monitor clicks, impressions, CTR, and average position.
-   [ ] Compare performance by query, page, country, device, and date
    range.

**Tool:** [Google Search
Console](https://search.google.com/search-console/about)

## Bing Webmaster Tools

-   [x] Create a Bing Webmaster Tools account.
-   [x] Add and verify the website.
-   [ ] Import verified properties from Google Search Console where
    available.
-   [x] Submit the XML sitemap.
-   [ ] Review indexing and crawl information.
-   [ ] Run Site Scan.
-   [ ] Review search performance.
-   [ ] Consider IndexNow for supported publishing workflows.

**Tool:** [Bing Webmaster Tools](https://www.bing.com/webmasters/about)

## Other search engines

Only configure these when they matter to the target audience:

-   [ ] Yandex Webmaster for relevant markets.
-   [ ] Baidu Webmaster Tools for China.
-   [ ] Naver Search Advisor for South Korea.

------------------------------------------------------------------------

# 3. On-Page SEO

Optimize each important, indexable page for its purpose and search
intent.

## Title tags and meta descriptions

-   [x] Give every important page a unique, descriptive `<title>`.
-   [x] Put the main topic or keyword naturally in the title.
-   [x] Make titles useful and specific rather than repetitive.
-   [x] Write a unique meta description for important pages.
-   [x] Summarize the page accurately in the description.
-   [x] Avoid keyword stuffing.
-   [x] Avoid duplicate titles and descriptions across important pages.
-   [ ] Remember that Google may generate a different title link or
    snippet.

## Canonical and robots directives

-   [x] Set a correct canonical URL on pages where canonicalization is
    needed.
-   [x] Ensure canonical URLs use the preferred HTTPS hostname.
-   [x] Ensure canonical URLs point to the correct equivalent page.
-   [x] Avoid conflicting canonical signals.
-   [x] Use `noindex` for pages that should not appear in search
    results.
-   [x] Do not block a page in `robots.txt` if a crawler needs to read
    its `noindex` directive.
-   [x] Keep canonical and sitemap signals consistent.

## Heading structure and page content

-   [x] Use a single, clear H1 heading per page (fix missing, empty, or
    duplicate H1s).
-   [x] Organize sections with descriptive H2 and H3 headings.
-   [x] Keep heading hierarchy logical.
-   [x] Make the page's purpose clear near the beginning.
-   [x] Answer the visitor's likely question or need.
-   [x] Use relevant terms naturally.
-   [x] Avoid keyword stuffing and repetitive boilerplate.
-   [x] Make important content available as crawlable text.
-   [x] Use descriptive link text.
-   [x] Add useful internal links.
-   [x] Remove empty, thin, or duplicate pages when they provide no
    distinct value.
-   [x] Ensure each page has a clear purpose and audience.

## URL optimization

Good:

``` text
https://example.com/blog/best-hair-accessories
```

Less useful:

``` text
https://example.com/page?id=12345&cat=2
```

Checklist:
-   [x] Use short, descriptive URLs where practical.
-   [x] Include the topic naturally where useful.
-   [x] Avoid unnecessary IDs and parameters in public-facing URLs.
-   [ ] Avoid changing established URLs without a reason.
-   [ ] Redirect old URLs when changing URL structure.
-   [x] Keep internal links updated after URL changes.

## Image SEO

-   [x] Use descriptive filenames.
-   [x] Add meaningful ALT text to informative images.
-   [ ] Use empty ALT text (`alt=""`) for decorative images.
-   [x] Compress images without unacceptable quality loss.
-   [x] Use WebP or AVIF where supported and appropriate.
-   [ ] Provide responsive image sizes using `srcset` and `sizes` where
    useful.
-   [x] Set image width and height to reduce layout shifts.
-   [x] Lazy-load below-the-fold images.
-   [x] Do not unnecessarily lazy-load the main above-the-fold or LCP
    image.
-   [ ] Use descriptive captions when they help visitors.
-   [x] Ensure important images are crawlable.
-   [ ] Consider an image sitemap for large image-focused sites.

## Social sharing metadata

-   [x] Add Open Graph title.
-   [x] Add Open Graph description.
-   [x] Add Open Graph image.
-   [x] Add Open Graph URL.
-   [x] Set the appropriate Open Graph type.
-   [x] Add Twitter/X card metadata.
-   [ ] Test how key pages appear when shared.

### Example metadata

``` html
<head>
  <title>Best Handmade Hair Accessories | Brand Name</title>
  <meta
    name="description"
    content="Discover handmade hair accessories, including bows and scrunchies."
  />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://example.com/" />

  <meta property="og:title" content="Brand Name" />
  <meta
    property="og:description"
    content="Discover our latest collection."
  />
  <meta
    property="og:image"
    content="https://example.com/og-image.jpg"
  />
  <meta property="og:url" content="https://example.com/" />
  <meta property="og:type" content="website" />

  <meta name="twitter:card" content="summary_large_image" />
</head>
```

------------------------------------------------------------------------

# 4. Structured Data and Schema Markup

Use relevant Schema.org structured data to describe the content of a
page. Structured data can make pages eligible for certain search
enhancements, but it does not guarantee rich results or higher rankings.

  Schema type             Typical use
  ----------------------- -------------------------------------
  `Organization`          Company or organization information
  `WebSite`               Website-level information
  `BreadcrumbList`        Breadcrumb navigation
  `Article`               Articles
  `BlogPosting`           Blog posts
  `Product`               Product pages
  `ProductGroup`          Product variants
  `Offer`                 Product or service offers
  `Review`                Eligible genuine reviews
  `AggregateRating`       Eligible aggregated ratings
  `LocalBusiness`         Local business information
  `Restaurant`            Restaurant information
  `Service`               Service pages
  `Person`                Person or author profiles
  `Event`                 Events
  `VideoObject`           Video pages
  `JobPosting`            Job listings
  `SoftwareApplication`   Software products
  `Course`                Course information

Checklist:
-   [x] Choose schema types relevant to the actual page.
-   [x] Prefer JSON-LD where practical.
-   [x] Ensure structured data matches visible page content.
-   [x] Use accurate names, URLs, prices, availability, and dates.
-   [x] Do not add fake reviews or ratings.
-   [x] Validate markup.
-   [x] Fix errors and investigate warnings.
-   [ ] Revalidate after template or content changes.

Testing tools: - [Google Rich Results
Test](https://search.google.com/test/rich-results) - [Schema.org
Validator](https://validator.schema.org/)

------------------------------------------------------------------------

# 5. Website Performance and Core Web Vitals

Measure real user experience as well as lab performance.

## Core Web Vitals targets

  Metric                                      Good target
  --------------------------------- ---------------------
  LCP (Largest Contentful Paint)      2.5 seconds or less
  INP (Interaction to Next Paint)          200 ms or less
  CLS (Cumulative Layout Shift)               0.1 or less

Targets are evaluated at the 75th percentile of page visits, separated
by mobile and desktop where applicable.

## Performance checklist

-   [x] Test important templates with PageSpeed Insights.
-   [x] Test both mobile and desktop.
-   [ ] Review field data when available.
-   [ ] Improve Largest Contentful Paint.
-   [ ] Reduce JavaScript bundle size.
-   [ ] Remove unused JavaScript and CSS.
-   [ ] Minify production assets.
-   [x] Enable Brotli or Gzip compression.
-   [ ] Configure browser caching.
-   [x] Use a CDN where appropriate.
-   [x] Optimize images and fonts.
-   [ ] Preload only genuinely critical resources.
-   [ ] Reduce render-blocking resources.
-   [x] Reduce unnecessary third-party scripts.
-   [ ] Implement code splitting where useful.
-   [x] Reduce unnecessary API requests.
-   [x] Set dimensions for images, embeds, and ads.
-   [x] Avoid injecting content above existing content.
-   [ ] Optimize server response time.
-   [ ] Use HTTP/2 or HTTP/3 where supported.
-   [ ] Re-test after major releases.

Tools: - [Google PageSpeed Insights](https://pagespeed.web.dev/) -
[Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) -
[GTmetrix](https://gtmetrix.com/) -
[WebPageTest](https://www.webpagetest.org/) - [Chrome UX
Report](https://developer.chrome.com/docs/crux/)

------------------------------------------------------------------------

# 6. Mobile SEO and Accessibility

## Mobile optimization

-   [x] Use responsive design.
-   [x] Verify mobile-first content parity.
-   [x] Ensure important text and links are present on mobile.
-   [x] Use readable font sizes.
-   [ ] Make buttons and controls easy to use.
-   [x] Avoid horizontal scrolling.
-   [ ] Ensure navigation works on small screens.
-   [x] Avoid intrusive interstitials.
-   [ ] Test forms on mobile devices.
-   [ ] Test multiple viewport sizes.
-   [x] Verify that mobile pages are not blocked from crawling.

## Accessibility

-   [x] Use semantic HTML.
-   [x] Add meaningful ALT text to informative images.
-   [ ] Use empty ALT text for decorative images.
-   [x] Associate labels with form fields.
-   [ ] Ensure keyboard navigation.
-   [ ] Provide visible focus states.
-   [ ] Maintain sufficient color contrast.
-   [x] Use descriptive link text.
-   [x] Use buttons for actions and links for navigation.
-   [x] Provide captions or transcripts for relevant media.
-   [ ] Test key flows with assistive technology where possible.

Tools: - [WAVE Accessibility Checker](https://wave.webaim.org/) -
[Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/)

------------------------------------------------------------------------

# 7. Keyword Research and Content SEO

## Keyword research

-   [x] Identify the target audience.
-   [x] Define the website's topics and services.
-   [x] Identify primary keywords.
-   [x] Identify secondary and related keywords.
-   [ ] Research long-tail keywords.
-   [ ] Discover topic clusters and keyword ideas using keyword research
    tools (e.g., Semrush Keyword Magic Tool, Keyword Strategy Builder).
-   [x] Identify search intent: informational, navigational, commercial,
    or transactional.
-   [ ] Review search results for the target query.
-   [ ] Check search volume and keyword difficulty where data is
    available.
-   [ ] Research competitor keywords, pages, and topics (e.g., Keyword
    Gap).
-   [ ] Find relevant question-based searches (People Also Ask, Reddit,
    forums, and Q&A communities).
-   [ ] Identify real AI prompts and conversational queries users ask
    LLMs (e.g., ChatGPT, Gemini, Perplexity).
-   [ ] Research local search terms if applicable.
-   [x] Map one primary topic/keyword to each important page (keyword
    map).
-   [x] Avoid creating multiple pages that compete for the same intent
    without a clear reason.

## Content creation and optimization

-   [x] Create original, useful content.
-   [x] Match content to the visitor's search intent.
-   [x] Make the page's value clear near the beginning.
-   [x] Use descriptive headings.
-   [x] Include examples, evidence, and practical detail where useful.
-   [x] Add relevant internal links.
-   [ ] Cite trustworthy external sources where appropriate.
-   [x] Add images, diagrams, or videos when they improve understanding.
-   [x] Keep information accurate and up to date.
-   [x] Add author information where relevant.
-   [x] Demonstrate first-hand experience where applicable.
-   [x] Add publication and modification dates when useful and accurate.
-   [ ] Fix keyword cannibalization and consolidate overlapping pages
    when appropriate.
-   [ ] Audit existing content regularly to refresh, consolidate, or
    prune underperforming pages.
-   [ ] Remove or improve content that is unhelpful or outdated.
-   [ ] Review content for factual errors and broken references.

## Content strategy

-   [x] Create topic clusters around core subjects.
-   [x] Publish tutorials and how-to guides where useful.
-   [ ] Create comparison pages where users need to evaluate options.
-   [ ] Publish case studies and original research where possible.
-   [x] Create FAQs from real customer questions.
-   [ ] Build useful resource pages.
-   [ ] Maintain an editorial calendar.
-   [ ] Review content performance and update priorities.

Keyword research tools: - [Google Search](https://www.google.com/) -
[Google Keyword
Planner](https://ads.google.com/home/tools/keyword-planner/) - [Google
Trends](https://trends.google.com/trends/) -
[Ahrefs](https://ahrefs.com/) - [Semrush](https://www.semrush.com/)
(Keyword Magic Tool, Keyword Strategy Builder, Keyword Gap, AI
Visibility Toolkit, Position Tracking, On Page SEO Checker) -
[Ubersuggest](https://neilpatel.com/ubersuggest/) -
[AnswerThePublic](https://answerthepublic.com/)

------------------------------------------------------------------------

# 8. Off-Page SEO and Backlinks

Focus on earning relevant, editorially justified links and building a
real brand. Avoid buying manipulative links or participating in link
schemes.

## Backlink checklist

-   [ ] Review competitor backlink profiles.
-   [ ] Run a backlink gap analysis to find domains linking to
    competitors but not to you.
-   [ ] Identify relevant publications and websites.
-   [ ] Find new link opportunities (broken-link reclamation, resource
    pages, digital PR, and relevant directories).
-   [ ] Create resources worth referencing.
-   [ ] Build genuine industry partnerships.
-   [ ] Contribute useful expert commentary.
-   [ ] Consider relevant guest contributions when they serve the
    audience.
-   [x] Submit to legitimate, relevant directories.
-   [ ] Monitor new and lost backlinks.
-   [ ] Review suspicious backlink patterns.
-   [ ] Investigate manual actions before considering disavowal.
-   [ ] Do not disavow links routinely without a clear reason.

## Brand and local presence

-   [ ] Create or update a Google Business Profile if the business is
    eligible.
-   [ ] Keep business name, address, and phone details consistent where
    applicable.
-   [ ] Create relevant social media profiles.
-   [x] Maintain accurate company details on trusted platforms.
-   [ ] Encourage genuine customer reviews without incentives that
    violate platform policies.
-   [ ] Respond appropriately to customer reviews.
-   [ ] Monitor brand mentions and turn unlinked mentions into
    backlinks.
-   [ ] Keep contact and location details current.

Off-page & link tools: Semrush (Backlink Analytics, Backlink Gap, Link
Building Tool, Brand Monitoring), Ahrefs, Google Business Profile.

------------------------------------------------------------------------

# 9. Analytics and Tracking

## Google Analytics 4

-   [x] Create a GA4 property.
-   [x] Install the tracking tag.
-   [ ] Verify data collection.
-   [ ] Configure relevant events.
-   [ ] Track form submissions.
-   [ ] Track leads.
-   [ ] Track purchases and revenue for e-commerce.
-   [ ] Mark appropriate events as key events.
-   [ ] Configure cross-domain measurement if needed.
-   [ ] Configure consent management where required.
-   [ ] Filter or account for internal traffic where appropriate.
-   [x] Connect GA4 with Search Console.

**Tool:** [Google Analytics](https://analytics.google.com/)

## Search performance monitoring

-   [ ] Monitor clicks.
-   [ ] Monitor impressions.
-   [ ] Monitor click-through rate.
-   [ ] Monitor average position as a directional metric.
-   [ ] Identify queries with growing impressions.
-   [ ] Identify pages losing clicks.
-   [ ] Find high-impression, low-CTR pages for review.
-   [ ] Segment performance by device, country, query, and page.
-   [ ] Monitor indexing and crawling issues.
-   [ ] Monitor manual actions and security issues.
-   [ ] Compare equivalent date ranges.

Additional tools: - [Google Tag
Manager](https://tagmanager.google.com/) - [Microsoft
Clarity](https://clarity.microsoft.com/) - [Looker
Studio](https://lookerstudio.google.com/)

------------------------------------------------------------------------

# 10. Advanced Technical SEO

Apply these tasks when the site's size, architecture, or audience makes
them relevant.

-   [ ] Implement `hreflang` for genuine multilingual or multi-regional
    pages.
-   [ ] Review pagination and discoverability of paginated content.
-   [ ] Manage faceted navigation and filter URL duplication on
    e-commerce sites.
-   [ ] Review crawl budget for large sites with many URLs.
-   [x] Optimize crawl depth so important pages are reachable within a
    few clicks of the homepage.
-   [x] Audit and fix orphan pages by adding relevant internal links.
-   [x] Fix broken internal links.
-   [ ] Identify crawl traps and infinite URL spaces.
-   [ ] Check JavaScript-rendered content.
-   [x] Ensure important links use crawlable anchor elements.
-   [ ] Review HTTP response headers.
-   [ ] Configure redirects carefully during migrations.
-   [ ] Verify canonical tags after migrations.
-   [ ] Check that staging and preview deployments are not indexed.
-   [ ] Review duplicate pages caused by parameters, hostnames, or URL
    variants.
-   [x] Keep important content accessible without requiring user
    interaction.

## AI search visibility (Agentic & GEO)

-   [ ] Audit AI visibility and brand citations across AI platforms and
    answer engines (e.g., ChatGPT, Gemini, Perplexity, AI Overviews).
-   [x] Publish clear, accurate, useful content.
-   [x] Use descriptive headings and page titles.
-   [x] Answer relevant questions directly.
-   [x] Structure content for AI extraction (concise direct answers,
    lists, tables, clear headings, and structured data).
-   [x] Include original research, data, and first-hand experience where
    possible.
-   [x] Make authorship and organization details clear.
-   [ ] Keep public business information accurate.
-   [ ] Earn credible mentions from relevant sources.
-   [x] Ensure important pages are crawlable.
-   [ ] Consider `/llms.txt` as an optional convention for AI agents (not
    a Google ranking requirement).
-   [ ] Monitor referral traffic from AI platforms where analytics can
    identify it.
-   [ ] Review crawler access policies based on business and licensing
    requirements.

Examples of crawlers include Googlebot, Bingbot, OAI-SearchBot, GPTBot,
ClaudeBot, and PerplexityBot. Their purposes and policies differ. Do not
blindly block or allow every crawler; make an informed decision.

AI visibility tools: Semrush AI Visibility Toolkit, LLMs (such as
ChatGPT and Gemini).

------------------------------------------------------------------------

# 11. SEO Audit Tools

  Tool                        Main purpose
  --------------------------- -----------------------------------------
  Google Search Console       Indexing and organic search performance
  Google Analytics 4          Traffic and conversions
  PageSpeed Insights          Performance and Core Web Vitals
  Chrome DevTools             DOM, network, rendering, and CWV debugging
  Lighthouse                  Technical and user-experience audits
  Screaming Frog SEO Spider   Website crawling and technical audits
  Ahrefs                      Backlinks and keyword research
  Semrush                     Site Audit, Keyword Magic/Gap, Backlinks, Position Tracking, On Page SEO Checker, Brand Monitoring, AI Visibility Toolkit
  Sitebulb                    Technical SEO auditing
  GTmetrix                    Performance testing
  Schema.org Validator        Structured data validation
  Google Rich Results Test    Rich result eligibility testing
  Bing Webmaster Tools        Bing indexing and performance
  Microsoft Clarity           Behaviour analytics
  Google Trends               Search interest over time
  Google Keyword Planner      Keyword research
  WAVE                        Accessibility testing

Useful links: - [Screaming Frog SEO
Spider](https://www.screamingfrog.co.uk/seo-spider/) -
[Sitebulb](https://sitebulb.com/) -
[Copyscape](https://www.copyscape.com/)

------------------------------------------------------------------------

# 12. SEO Maintenance Schedule

SEO is ongoing work, not a one-time setup.

  Frequency   Tasks
  ----------- ------------------------------------------------------------
  Daily       Check uptime and critical website errors
  Weekly      Review indexing issues and important broken links
  Weekly      Review organic traffic and query trends
  Weekly      Publish or improve content according to the editorial plan
  Monthly     Run a technical SEO crawl
  Monthly     Review backlinks and brand mentions
  Monthly     Review Core Web Vitals
  Monthly     Update outdated content
  Monthly     Review conversions and landing-page performance
  Quarterly   Revisit keyword and content strategy
  Quarterly   Review site architecture and internal linking
  Quarterly   Audit structured data
  Quarterly   Review competitor changes
  Annually    Review the overall SEO strategy and business goals

------------------------------------------------------------------------

# 13. Master Website SEO Launch Checklist

Use this condensed checklist before launching a new website.

## Phase 1: Technical setup

-   [ ] Custom domain configured
-   [x] HTTPS enabled
-   [x] HTTP-to-HTTPS redirect configured
-   [x] Preferred hostname configured
-   [x] `robots.txt` created and checked
-   [x] XML sitemap created and checked
-   [x] Sitemap referenced in `robots.txt`
-   [x] Canonical URLs configured
-   [x] Correct HTTP status codes
-   [x] 404 page created
-   [ ] 301 redirects configured where needed
-   [x] No accidental `noindex` directives
-   [ ] Staging environment protected from indexing

## Phase 2: Search engine setup

-   [x] Google Search Console configured
-   [x] Domain ownership verified
-   [x] XML sitemap submitted
-   [ ] Homepage inspected
-   [ ] Important URLs inspected
-   [x] Bing Webmaster Tools configured
-   [ ] IndexNow considered where applicable

## Phase 3: On-page SEO

-   [x] Unique title tags
-   [x] Useful meta descriptions
-   [x] Clear H1 headings
-   [x] Logical heading hierarchy
-   [x] Descriptive URLs
-   [x] Image ALT text
-   [x] Image compression
-   [x] Internal linking
-   [x] Open Graph tags
-   [x] Social sharing image

## Phase 4: Structured data

-   [ ] Organization schema where appropriate
-   [x] WebSite schema where appropriate
-   [x] Breadcrumb schema where appropriate
-   [x] Page-specific schema where appropriate
-   [x] Structured data validated

## Phase 5: Performance and mobile

-   [x] Responsive design
-   [x] PageSpeed Insights tested
-   [ ] Core Web Vitals reviewed
-   [x] Images optimized
-   [ ] JavaScript optimized
-   [ ] CSS optimized
-   [ ] Caching configured
-   [x] CDN configured where appropriate
-   [x] No major layout shifts
-   [ ] Mobile navigation and forms tested

## Phase 6: Content

-   [x] Keyword research completed
-   [x] Search intent identified
-   [x] Keywords mapped to pages
-   [x] Original, useful content published
-   [x] About page published where relevant
-   [x] Contact information available
-   [x] Privacy policy published where required
-   [x] Terms and conditions published where applicable
-   [x] Relevant supporting content published
-   [x] Content reviewed for accuracy

## Phase 7: Analytics

-   [x] GA4 configured
-   [x] Search Console connected to GA4
-   [x] Google Tag Manager configured if needed
-   [ ] Conversion tracking configured
-   [ ] Consent management reviewed
-   [ ] Analytics tested

## Phase 8: Final audit

-   [ ] Run Screaming Frog or another crawler
-   [x] Check broken links
-   [x] Check duplicate titles
-   [x] Check duplicate descriptions
-   [x] Check missing ALT text
-   [x] Check missing or unclear H1 headings
-   [x] Check canonical errors
-   [x] Check indexability
-   [x] Check mobile rendering
-   [x] Check structured data
-   [ ] Check security issues
-   [ ] Check JavaScript rendering
-   [x] Confirm important pages are internally linked

------------------------------------------------------------------------

# 14. SEO for React, Vite, and Next.js

Modern JavaScript frameworks need framework-aware SEO implementation.

  -----------------------------------------------------------------------
  SEO task                React + Vite            Next.js
  ----------------------- ----------------------- -----------------------
  Meta tags               Head management or      Metadata API
                          route-level             
                          implementation          

  Sitemap                 Plugin or custom        Plugin or generated
                          generation              route

  `robots.txt`            `public/robots.txt` or  `public/robots.txt` or
                          generated file          `app/robots.ts`

  Canonical               Route-level head        Metadata API
                          management              

  Structured data         JSON-LD                 JSON-LD

  Open Graph              Meta tags               Metadata API

  Server-side rendering   Requires additional     Supported
                          setup                   

  Static generation       Prerendering or SSG     Supported
                          solution                
  -----------------------------------------------------------------------

## React + Vite checklist

-   [ ] Confirm whether important pages are client-rendered only.
-   [ ] Add unique title and description metadata per route.
-   [ ] Add canonical URLs per route.
-   [ ] Generate a sitemap containing real, indexable routes.
-   [ ] Add and validate `robots.txt`.
-   [ ] Add structured data to relevant routes.
-   [ ] Ensure important page content can be rendered by search engines.
-   [ ] Consider SSR, SSG, or prerendering for important landing pages.
-   [ ] Test rendered HTML and Google URL Inspection.
-   [ ] Avoid shipping the same default title and description on every
    route.

## Next.js checklist

-   [ ] Use the Metadata API for titles and descriptions.
-   [ ] Configure canonical URLs.
-   [ ] Generate sitemap and robots files.
-   [ ] Add JSON-LD to relevant pages.
-   [ ] Use static generation or server rendering appropriately.
-   [ ] Ensure dynamic routes have useful metadata.
-   [ ] Test the rendered output.
-   [ ] Check image optimization and loading behaviour.

**Important:** Search engines can render JavaScript, but client-side
rendering can introduce delays and reliability issues. For pages where
organic search is important, verify the rendered content and consider
server-side rendering, static generation, or prerendering. Do not assume
that adding metadata in JavaScript solves every SEO issue.

------------------------------------------------------------------------

# 15. Official SEO Documentation

Bookmark these primary references:

  ------------------------------------------------------------------------------------------------------------------------------------------------
  Resource                                                                                                     What it covers
  ------------------------------------------------------------------------------------------------------------ -----------------------------------
  [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)         SEO fundamentals

  [Google Search Essentials](https://developers.google.com/search/docs/essentials)                             Technical requirements and spam
                                                                                                               policies

  [Google Search Central](https://developers.google.com/search)                                                Search documentation

  [Search Console getting                                                                                      Search Console setup
  started](https://developers.google.com/search/docs/monitor-debug/search-console-start)                       

  [Google indexing documentation](https://developers.google.com/search/docs/crawling-indexing)                 Crawling and indexing

  [Google sitemap                                                                                              XML sitemaps
  documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)           

  [Google structured data                                                                                      Structured data
  documentation](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)   

  [Web Vitals](https://web.dev/articles/vitals)                                                                User experience metrics

  [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/bing-webmaster-guidelines-30fba23a)         Bing SEO guidance
  ------------------------------------------------------------------------------------------------------------------------------------------------

------------------------------------------------------------------------

# 16. Priority Guide

  -----------------------------------------------------------------------
  Priority                Work area               Why it matters
  ----------------------- ----------------------- -----------------------
  P0                      Domain, HTTPS,          Establishes crawl and
                          robots.txt, sitemap     access foundations

  P0                      Search Console          Provides indexing and
                                                  search diagnostics

  P0                      Indexability and        Helps search engines
                          canonicalization        find the intended pages

  P1                      Titles, descriptions,   Clarifies page topics
                          headings                and search appearance

  P1                      Mobile experience       Supports usability and
                                                  mobile-first indexing

  P1                      Core Web Vitals         Measures real-world
                                                  user experience

  P1                      Analytics and           Measures business
                          conversion tracking     outcomes

  P1                      Relevant structured     Helps search engines
                          data                    interpret page content

  P2                      Keyword research and    Builds relevance for
                          content                 target searches

  P2                      Internal linking        Helps users and
                                                  crawlers discover pages

  P2                      Backlinks and brand     Builds reputation and
                          authority               discovery

  P3                      Advanced crawl          Useful for complex or
                          optimization            large websites

  P3                      AI search visibility    Emerging discovery and
                                                  measurement area
  -----------------------------------------------------------------------

## Final principle

Do not confuse an SEO setup checklist with an SEO strategy.

-   **Technical SEO** helps search engines crawl, render, and understand
    a site.
-   **Content SEO** helps pages satisfy search intent.
-   **Off-page SEO** helps build reputation and authority.
-   **Analytics** shows whether organic visibility is producing
    meaningful results.

Complete the technical foundation first, then continuously improve
content, user experience, and authority based on evidence from search
and analytics data.
