# Production Deployment & Hosting Guide

**Target Domain:** https://nextgencrafter.in/  
**Application Architecture:** Single Page Application (React 19 + Vite 8)  
**Distribution:** Global Edge CDN / Caching Layer

---

## 1. Environment Configuration

Create a `.env.production` file or set the environment variables in your hosting dashboard:

```bash
# Lead generation Google Apps Script endpoint
VITE_LEAD_FORM_ENDPOINT=https://script.google.com/macros/s/AKfycbytGn68PrRnBgn_xG4S5nQ0nNZNicCe9e6fOoby0z2xqWKdiGDbHwdiP-U_7B7-EY7K/exec

# Official WhatsApp number (without + symbol)
VITE_WHATSAPP_NUMBER=918838171655

# Contact email
VITE_COMPANY_EMAIL=nextgencrafter7@gmail.com

# Production Domain
VITE_SITE_URL=https://nextgencrafter.in
```

---

## 2. Production Build Commands

```bash
# Install dependencies
npm install

# Run production build
npm run build

# Preview build locally on http://localhost:4173
npm run preview
```

The output files will be written to the `dist/` directory.

---

## 3. Hosting Platform Configuration

### Option A: Netlify Deployment
Create `dist/_redirects` (or in `public/_redirects`):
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

### Option B: Vercel Deployment (`vercel.json`)
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "redirects": [
    { "source": "/services/automation", "destination": "/services/business-automation", "permanent": true },
    { "source": "/services/mobile-app-development", "destination": "/services/software-development", "permanent": true },
    { "source": "/services/security-solutions", "destination": "/services/custom-software-development", "permanent": true },
    { "source": "/services/security-auditing", "destination": "/services/website-maintenance", "permanent": true },
    { "source": "/services/cctv-installation", "destination": "/services/software-development", "permanent": true },
    { "source": "/services/pc-laptop-support", "destination": "/contact", "permanent": true },
    { "source": "/services/online-tutoring", "destination": "/about", "permanent": true },
    { "source": "/industries/gyms", "destination": "/industries/ecommerce-retail", "permanent": true },
    { "source": "/industries/real-estate", "destination": "/industries/construction-interior-design", "permanent": true },
    { "source": "/industries/home-services", "destination": "/industries/construction-interior-design", "permanent": true }
  ]
}
```

### Option C: Apache / cPanel / Shared Hosting (`.htaccess`)
A `.htaccess` file should be placed in the document root:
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

---

## 4. Post-Deployment Verification Checklist
1. Visit `https://nextgencrafter.in/` and verify SSL certificate and green lock.
2. Check `https://nextgencrafter.in/robots.txt` and `https://nextgencrafter.in/sitemap.xml`.
3. Submit `https://nextgencrafter.in/sitemap.xml` in Google Search Console.
4. Test project enquiry submission on `/contact` and `/free-website-audit`. Verify record appears in the Google Sheet.
5. Click the floating WhatsApp button on mobile and desktop to verify pre-filled messages appear in WhatsApp.
6. Verify 301 redirects function correctly by navigating to `/services/automation`.
