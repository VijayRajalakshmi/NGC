# URL Redirection & Legacy Route Mapping

**Context:** Next Gen Crafter Technologies URL Restructuring & Migration  
**Target:** Prevent 404 dead ends, preserve any historical crawl equity, and streamline the user journey.

---

## 1. Redirect Table

| Old / Legacy Route | New Destination Route | Redirect Type | Justification / Notes |
|---|---|---|---|
| `/services/web-development` | `/services/web-development` | 200 OK | Retained and expanded as core Web Development hub |
| `/services/seo` | `/services/seo` | 200 OK | Retained and upgraded to SEO Services |
| `/services/local-seo` | `/services/local-seo` | 200 OK | Retained and enhanced with Google Maps details |
| `/services/automation` | `/services/business-automation` | 301 Permanent | Upgraded to specific "business-automation" slug |
| `/services/mobile-app-development` | `/services/software-development` | 301 Permanent | Consolidated under Software Development division |
| `/services/digital-marketing` | `/services/digital-marketing` | 200 OK | Retained and repositioned as supporting growth service |
| `/services/security-solutions` | `/services/custom-software-development` | 301 Permanent | Peripheral IT service replaced by core software offering |
| `/services/security-auditing` | `/services/website-maintenance` | 301 Permanent | Security maintenance incorporated into web maintenance |
| `/services/cctv-installation` | `/services/software-development` | 301 Permanent | Deprecated non-core hardware service redirected to tech core |
| `/services/pc-laptop-support` | `/contact` | 301 Permanent | Deprecated non-core hardware repair redirected to contact |
| `/services/online-tutoring` | `/about` | 301 Permanent | Deprecated non-core educational service redirected to about |
| `/industries/gyms` | `/industries/ecommerce-retail` | 301 Permanent | Merged gym niche into broader commercial retail solutions |
| `/industries/real-estate` | `/industries/construction-interior-design` | 301 Permanent | Unified with construction and interior design sector |
| `/industries/home-services` | `/industries/construction-interior-design` | 301 Permanent | Unified under construction & residential services |
| `/work/coimbatore-waterproofing` | `/work/coimbatore-waterproofing` | 200 OK | Preserved verified case study |
| `/work/jf-spaces` | `/work/jf-spaces` | 200 OK | Preserved verified case study |
| `/work/chennai-dslr-buyers` | `/work/chennai-dslr-buyers` | 200 OK | Preserved verified case study |

---

## 2. Server Configuration Snippet

### For Netlify (`_redirects`):
```
/services/automation               /services/business-automation       301
/services/mobile-app-development   /services/software-development      301
/services/security-solutions       /services/custom-software-development 301
/services/security-auditing        /services/website-maintenance       301
/services/cctv-installation        /services/software-development      301
/services/pc-laptop-support        /contact                            301
/services/online-tutoring          /about                              301
/industries/gyms                   /industries/ecommerce-retail        301
/industries/real-estate            /industries/construction-interior-design 301
/industries/home-services          /industries/construction-interior-design 301
/*                                 /index.html                         200
```

### For Apache (`.htaccess`):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^services/automation$ /services/business-automation [R=301,L]
  RewriteRule ^services/mobile-app-development$ /services/software-development [R=301,L]
  RewriteRule ^services/security-solutions$ /services/custom-software-development [R=301,L]
  RewriteRule ^services/security-auditing$ /services/website-maintenance [R=301,L]
  RewriteRule ^services/cctv-installation$ /services/software-development [R=301,L]
  RewriteRule ^services/pc-laptop-support$ /contact [R=301,L]
  RewriteRule ^services/online-tutoring$ /about [R=301,L]
  RewriteRule ^industries/gyms$ /industries/ecommerce-retail [R=301,L]
  RewriteRule ^industries/real-estate$ /industries/construction-interior-design [R=301,L]
  RewriteRule ^industries/home-services$ /industries/construction-interior-design [R=301,L]
  
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>
```
