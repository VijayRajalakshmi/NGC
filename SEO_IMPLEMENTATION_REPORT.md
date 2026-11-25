# Next Gen Crafter Technologies — SEO Implementation & Keyword Architecture Report

**Company:** Next Gen Crafter Technologies  
**Website:** [https://nextgencrafter.in/](https://nextgencrafter.in/)  
**Target Markets:** Chennai (HQ), Coimbatore, Madurai, Trichy, Salem, Tamil Nadu, Pan-India  
**Primary Focus:** Web Development & Software Engineering Services  

---

## 1. Initial Keyword Architecture & Target Mapping

### 1.1 Homepage Focus
- **Primary Keywords:** Web Development Company Chennai, Software Development Company Chennai
- **Supporting Terms:** Custom React developers Chennai, business software engineering Tamil Nadu, high-performance website design
- **Title Tag:** `Web & Software Development Chennai | Next Gen Crafter` (< 60 chars)
- **Meta Description:** `We design and develop high-performance websites, custom software, CRM systems, and business automation solutions in Chennai, Tamil Nadu.` (< 160 chars)

### 1.2 Web Development Division
| Route | Primary Keyword | Title Tag (< 60 chars) |
| :--- | :--- | :--- |
| `/services/web-development` | Web Development Services Chennai | Web Development Company Chennai \| Next Gen Crafter |
| `/services/business-website-development` | Business Website Development | Business Website Development \| Next Gen Crafter |
| `/services/ecommerce-website-development` | Ecommerce Website Development | Ecommerce Website Development \| Next Gen Crafter |
| `/services/custom-web-applications` | Custom Web Application Development | Custom Web Applications \| Next Gen Crafter |
| `/services/website-redesign` | Website Redesign Services | Website Redesign Company \| Next Gen Crafter |
| `/services/website-maintenance` | Website Maintenance AMC | Website Maintenance Services \| Next Gen Crafter |

### 1.3 Software Development Division
| Route | Primary Keyword | Title Tag (< 60 chars) |
| :--- | :--- | :--- |
| `/services/software-development` | Software Development Company | Software Development Company \| Next Gen Crafter |
| `/services/custom-software-development` | Custom Software Development | Custom Software Development \| Next Gen Crafter |
| `/services/crm-development` | CRM Development Company | Custom CRM Development \| Next Gen Crafter |
| `/services/saas-application-development` | SaaS Application Development | SaaS Application Development \| Next Gen Crafter |
| `/services/business-automation` | Business Automation & Workflows | Business Automation Services \| Next Gen Crafter |
| `/services/api-integration` | API Integration & Webhooks | Custom API Integration \| Next Gen Crafter |

### 1.4 Digital Growth Division
| Route | Primary Keyword | Title Tag (< 60 chars) |
| :--- | :--- | :--- |
| `/services/digital-growth` | Digital Growth Services | Digital Growth Services \| Next Gen Crafter |
| `/services/seo-services` | SEO Services Chennai | Technical SEO Services \| Next Gen Crafter |
| `/services/local-seo` | Local SEO Services Chennai | Local SEO Services Chennai \| Next Gen Crafter |
| `/services/digital-marketing` | Digital Marketing Services | Performance Digital Marketing \| Next Gen Crafter |
| `/services/google-business-profile` | Google Business Profile Optimization | Google Business Profile SEO \| Next Gen Crafter |

---

## 2. On-Page Structure & Heading Hierarchy

- **Single `<h1>` Rule:** Strictly enforced across all 30 routes.
  - Homepage: `Building Digital Experiences. <span>Engineering Business Growth.</span>`
  - Service Hub: `Engineered Web & Software Solutions for Scaling Businesses`
  - Contact Page: `Let’s Engineer Your Next Digital Project`
- **Heading Order:** `<h1>` → `<h2>` for primary sections → `<h3>` for cards/modules → `<h4>` for sub-points.
- **Descriptive Alt Text:** Applied to all brand marks (`public/logo.png`, `public/Icon.png`) and project imagery.

---

## 3. Structured Data (JSON-LD) Implementations

### 3.1 Organization & ProfessionalService
Embedded on global layout:
- Legal Name: `Next Gen Crafter Technologies`
- Address: Chennai, Tamil Nadu, India (`postalCode: 600001`, `addressCountry: IN`)
- Telephone: `+91 88381 71655`
- URL: `https://nextgencrafter.in`
- Logo: `https://nextgencrafter.in/logo.png`
- SameAs: `https://www.instagram.com/next_gen_crafter`
- AreaServed: Chennai, Coimbatore, Madurai, Trichy, Salem, Tamil Nadu

### 3.2 Service Schema
Programmatically rendered on `/services/*` with service type, description, provider reference, and service areas.

### 3.3 BreadcrumbList Schema
Hierarchical navigation path generated dynamically per route for rich snippet Google breadcrumbs.

### 3.4 FAQPage Schema
Embedded across homepage and service routes with valid Q&A arrays for collapsible search snippet exposure.

---

## 4. Crawling, Indexing & Canonicalization

- **Robots.txt:** Configured in `public/robots.txt` with permissive crawling (`User-agent: * Allow: /`) and explicit Sitemap directive pointing to `https://nextgencrafter.in/sitemap.xml`.
- **Sitemap.xml:** Complete XML sitemap covering all 30 canonical application URLs with current `<lastmod>` tags.
- **Canonical Tags:** Implemented via `<SEO canonical="..." />` component utilizing `<link rel="canonical" href="https://nextgencrafter.in/..." />`.
- **Open Graph & Twitter Cards:** Full meta card suite included on all pages (`og:title`, `og:description`, `og:image`, `og:url`, `twitter:card`).
