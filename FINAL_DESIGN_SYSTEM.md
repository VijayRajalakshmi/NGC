# Next Gen Crafter Technologies — Final Design System Specification

**Company:** Next Gen Crafter Technologies  
**Tagline:** Craft. Create. Conquer.  
**Website:** [https://nextgencrafter.in/](https://nextgencrafter.in/)  
**HQ Location:** Chennai, Tamil Nadu, India (+91 88381 71655)  
**Status:** Approved & Implemented Production Standard  

---

## 1. Company Positioning & Brand Architecture

### Primary Positioning
**Web Development & Software Engineering Company**

### Core Service Divisions
1. **Web Development:** High-performance React & Vite corporate sites, custom web apps, ecommerce architectures, website redesigns, and continuous maintenance.
2. **Software Development:** Custom software engineering, dedicated CRM pipelines, SaaS application foundations, business automation, and RESTful API integrations.
3. **Digital Growth & Marketing (Supporting):** Technical SEO, Google Maps / Local SEO optimization, conversion rate optimization (CRO), and Google Business Profile management.

### Brand Messaging
- **Brand Statement:** *"Building Digital Experiences. Engineering Business Growth."*
- **Supporting Description:** *"We design and develop high-performance websites, scalable software applications and intelligent digital solutions that help businesses operate smarter and grow confidently."*
- **Primary Call to Action (CTA):** `Start Your Project`
- **Secondary Call to Action (CTA):** `Explore Our Work`

---

## 2. Color System: Palette A (Balanced Intensity & Strict Light Theme)

> **Mandate:** The entire website operates strictly on a **LIGHT THEME**. Dark backgrounds and dark sections have been eliminated across all routes and subpages.

### Core Color Tokens

```css
:root {
  /* Primary & Accent Branding */
  --color-primary: #465CFF;         /* Electric Blue - Primary Actions & Active State */
  --color-secondary: #8055E8;       /* Violet - Engineering Accents & Sub-headings */
  --color-accent: #FF684A;          /* Coral - High-Priority Visual Focus & Badges */

  /* Surface & Background Hierarchy */
  --color-background: #FAFBFF;      /* Ultra-light Crisp Canvas */
  --color-background-soft: #F2F0FF; /* Pastel Lavender - Structural Blocks & Cards */
  --color-background-blue: #EDF3FF; /* Light Blue - Technology Tiers & Pills */
  --color-white: #FFFFFF;           /* Pure White - Cards, Navbars, Footers */

  /* High-Contrast Editorial Typography */
  --color-text-primary: #20243A;    /* Deep Charcoal Slate (WCAG AAA on White) */
  --color-text-secondary: #697386;  /* Balanced Secondary Slate (WCAG AA) */
  --color-text-muted: #94A3B8;      /* Captions, Microcopy & Inactive States */

  /* Structural Borders */
  --color-border: #E5E7F2;          /* Subtle Delimiter */
  --color-border-subtle: #F0F2FA;

  /* Interactive States */
  --color-primary-hover: #3549E8;
  --color-secondary-hover: #7045D8;
  --color-accent-hover: #E85638;
}
```

### Color Distribution Hierarchy
- **60% Neutral Canvas:** Pure White (`#FFFFFF`) and Soft Background (`#FAFBFF`).
- **25% Pastel Surfaces:** Pastel Lavender (`#F2F0FF`) and Light Blue (`#EDF3FF`).
- **10% Brand Anchors:** Electric Blue (`#465CFF`) and Violet (`#8055E8`).
- **5% Coral Accents:** Coral (`#FF684A`) reserved for high-impact CTAs, badges, and attention points.

---

## 3. Typography Architecture

- **Primary Headings:** `Manrope`, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
  - Weights: `700` (Bold), `800` (Extra Bold)
  - Letter-spacing: `-0.035em` to `-0.04em`
  - Responsive sizing using fluid `clamp()`
- **Body & Paragraphs:** `Inter`, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
  - Line-height: `1.75` for effortless editorial readability
  - Weights: `400` (Regular), `500` (Medium), `600` (Semi-Bold)
- **Technical & Code Notation:** `JetBrains Mono`, `Fira Code`, monospace

---

## 4. Component Design Patterns

### Sticky Navigation
- **Background:** `rgba(255, 255, 255, 0.95)` with `backdrop-filter: blur(16px)`
- **Border:** `1px solid var(--color-border)`
- **Brand Title:** `#20243A` with Electric Blue `#465CFF` tagline
- **Links:** `#697386` with hover and active state `#465CFF`
- **Active Indicator:** Electric Blue pill underline (`#465CFF`)
- **Action CTA:** Electric Blue `#465CFF` with white typography

### Interactive 3D Engineering Object
- **Canvas:** Alpha transparency enabled for seamless blending onto the white radial gradient
- **Ambient Illumination:** Pure White `0xFFFFFF` at intensity `1.8`
- **Outer Geometric Structure:** Metallic Electric Blue (`0x465CFF`) with metalness `0.85`
- **Mid Ring Structure:** Violet (`0x8055E8`) with subtle perspective tilt
- **Inner Ring Component:** Metallic Silver (`0xC8D2DC`)
- **Central Core:** Slate-silver icosahedron (`0x8C9AA8`) encased in violet wireframe cage (`0x8055E8`)
- **Connection Nodes:** Instanced glowing coral spheres (`0xFF684A`)
- **Circuit Bus:** Electric Blue segment lines (`0x465CFF`)

### Buttons & Interactive Touchpoints
- **Primary Button (`.btn-primary`):** Electric Blue `#465CFF` with `#FFFFFF` text and hover `#3549E8`.
- **Secondary Button (`.btn-secondary`):** Soft Lavender `#F2F0FF` with `#465CFF` text and light border `#E5E7F2`.
- **Accent Button (`.btn-accent`):** Coral `#FF684A` with `#FFFFFF` text and hover `#E85638`.
- **White Button (`.btn-white`):** Pure `#FFFFFF` with `#465CFF` text for gradient backdrops.

### Subpage & Hero Architecture
- Universal subpage heroes use soft radial gradient: `radial-gradient(circle at 85% 15%, rgba(242, 240, 255, 0.95) 0%, rgba(237, 243, 255, 0.5) 45%, #FAFBFF 80%)`.
- Delimited with subtle light border `#E5E7F2`.
- High-contrast headings `#20243A` and secondary descriptions `#697386`.

### Final Call-To-Action (Hero Gradient)
- Controlled gradient section: `linear-gradient(135deg, #465CFF 0%, #8055E8 100%)`.
- Typography: `#FFFFFF` headings and soft white body copy.
- Primary CTA: High-contrast Coral button (`.btn-accent`).
- Secondary CTA: Contrast White button (`.btn-white`).

### Footer Architecture
- **Background:** Pure White (`#FFFFFF`).
- **Border-top:** `1px solid var(--color-border)`.
- **Text & Links:** Deep Charcoal `#20243A` for headers and `#697386` for links with `#465CFF` hover.
- **Top CTA Card:** Electric Blue + Violet gradient with coral action button.
- **Social Chips:** Soft lavender `#F2F0FF` background with verified channel branding on hover.
