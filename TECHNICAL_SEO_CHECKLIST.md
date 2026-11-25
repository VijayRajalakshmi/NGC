# Technical SEO & Compliance Checklist

**Site:** https://nextgencrafter.in/  
**Target:** 100% Crawlability, Zero Indexation Errors, Comprehensive JSON-LD Coverage

---

## 1. Core Technical Foundations Checklist

- [x] **XML Sitemap:** Complete, valid `sitemap.xml` in `public/` containing all 30 production routes with lastmod timestamps and change frequencies.
- [x] **Robots.txt:** Standard crawl permissions pointing to `https://nextgencrafter.in/sitemap.xml`.
- [x] **Canonical Tags:** Dynamic `<link rel="canonical" href="..." />` on every page using `react-helmet-async`.
- [x] **Static Fallbacks in `index.html`:** Pre-configured meta title, meta description, and social graph tags for bots that do not execute JavaScript.
- [x] **Font Optimization:** Google Fonts preconnected (`fonts.googleapis.com` and `fonts.gstatic.com`) to eliminate render-blocking CSS delays.
- [x] **Heading Structure:** Strictly single `<h1>` per page, followed by logical `<h2>` and `<h3>` tags.
- [x] **Image Alt Text:** All images, icons, and diagrams have descriptive accessibility and SEO `alt` attributes.
- [x] **Mobile-First Responsive Layout:** Fluid container typography (`clamp()`), flex/grid layouts with zero horizontal scroll at 320px viewport.
- [x] **Structured Data (JSON-LD):**
  - `Organization` (Name, logo, founding location, official contact, social profiles)
  - `LocalBusiness` (Chennai headquarters, coordinates, contact numbers, area served)
  - `WebSite` (Site URL, potentialAction search query)
  - `BreadcrumbList` (Hierarchical page trace)
  - `Service` (Service type, provider, area served, terms)
  - `FAQPage` (Schema-compliant question/answer pairs)
  - `Article` (Author, datePublished, publisher for insight posts)

---

## 2. Status Code & Redirection Checklist

- [x] **404 Handling:** Custom, branded NotFound component with fast recovery pathways (Home, Services, Contact, Audit).
- [x] **Clean URLs:** Strict lowercase, hyphen-delimited slugs with zero trailing slash inconsistencies.
- [x] **Internal Linking:** Every service and industry page reachable within maximum 2 clicks from the homepage or global header.
