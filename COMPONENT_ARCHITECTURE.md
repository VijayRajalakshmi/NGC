# Component Architecture & Design System

---

## 1. Directory & Component Hierarchy

```
src/
├── components/
│   ├── common/
│   │   ├── Container.jsx              # Responsive layout wrapper with max-width constraint
│   │   ├── PageShell.jsx              # Master page wrapper with dynamic header/footer
│   │   ├── Breadcrumb.jsx             # Accessible hierarchical breadcrumb trail
│   │   ├── ScrollToTop.jsx            # Automatic scroll restoration on route changes
│   │   └── Buttons.jsx                # Primary, Secondary, and Accent CTA buttons
│   ├── navbar/
│   │   ├── Navbar.jsx                 # Desktop mega-menu, sticky state, mobile trigger
│   │   ├── MegaMenu.jsx               # Categorized dropdown (Web, Software, Growth, Industries)
│   │   ├── MobileDrawer.jsx           # Animated slide-out menu with accordion categories
│   │   └── Navbar.css
│   ├── footer/
│   │   ├── Footer.jsx                 # Comprehensive 4-column engineering footer
│   │   └── Footer.css
│   ├── forms/
│   │   ├── ProjectEnquiryForm.jsx     # High-conversion enquiry with budget & timeline tiers
│   │   ├── FreeAuditForm.jsx          # Dedicated lead magnet website audit request form
│   │   └── FormStyles.css
│   ├── seo/
│   │   ├── SEO.jsx                    # React Helmet Async meta wrapper
│   │   └── StructuredData.jsx         # JSON-LD generator for all schema types
│   ├── whatsapp/
│   │   ├── FloatingWhatsApp.jsx       # Persistent floating WhatsApp launcher with modal message picker
│   │   └── FloatingWhatsApp.css
│   └── ui/
│       ├── SectionHeading.jsx         # Eyebrow + H2 + description presentation
│       ├── ServiceCard.jsx            # Standardized service preview card
│       ├── CaseStudyCard.jsx          # Verified portfolio project card
│       ├── Accordion.jsx              # Accessible FAQ disclosure widget
│       └── ProcessTimeline.jsx        # 6-step engineering methodology display
├── data/                              # Pure data models decoupled from JSX
│   ├── servicesData.js
│   ├── industryData.js
│   ├── portfolioData.js
│   ├── insightsData.js
│   └── pricingData.js
└── styles/
    ├── variables.css                  # Color palette, spacing, typography, shadow tokens
    ├── global.css                     # Base reset, responsive typography, utility classes
    └── animations.css                 # Smooth transitions, subtle hardware-accelerated motion
```

---

## 2. Design System Tokens (`src/styles/variables.css`)

```css
:root {
  /* Brand Palette */
  --color-primary-dark: #101114;
  --color-secondary-dark: #191B20;
  --color-dark-surface: #22252C;
  --color-dark-border: #2E333D;
  
  --color-accent: #FF6B35;
  --color-accent-hover: #E85520;
  --color-accent-light: rgba(255, 107, 53, 0.12);
  
  --color-white: #FFFFFF;
  --color-light-bg: #F8F9FA;
  --color-light-surface: #FFFFFF;
  --color-light-border: #E5E7EB;
  
  --color-text-primary: #101114;
  --color-text-secondary: #525866;
  --color-text-muted: #8B8F98;
  --color-text-light: #F3F4F6;
  --color-text-light-muted: #9CA3AF;
  
  /* Typography */
  --font-heading: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  
  /* Layout & Spacing */
  --container-max-width: 1240px;
  --section-padding-y: clamp(4rem, 8vw, 7.5rem);
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-full: 9999px;
  
  /* Elevations */
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.04);
  --shadow-md: 0 8px 24px rgba(0,0,0,0.08);
  --shadow-dark: 0 16px 40px rgba(0,0,0,0.35);
  --shadow-accent: 0 8px 24px rgba(255, 107, 53, 0.25);
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;
  --transition-smooth: 350ms cubic-bezier(0.16, 1, 0.3, 1);
}
```
