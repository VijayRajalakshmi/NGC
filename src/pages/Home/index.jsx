import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Layers,
  Cpu,
  ShieldCheck,
  Zap,
  Search,
  ExternalLink,
  MessageCircle,
  Clock,
} from 'lucide-react'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import RevealOnScroll from '../../components/common/RevealOnScroll.jsx'
import SEO from '../../components/seo/SEO.jsx'
import { GlobalSiteSchemas } from '../../components/seo/StructuredData.jsx'
import siteConfig from '../../config/siteConfig.js'
import portfolioData from '../../data/portfolioData.js'
import insightsData from '../../data/insightsData.js'
import SceneFallback from '../../components/3d/SceneFallback.jsx'
import ServiceCards3D from '../../components/3d/ServiceCards3D.jsx'
import TechnologyOrbit from '../../components/3d/TechnologyOrbit.jsx'
import './Home.css'

// Lazy-load Three.js interactive 3D hero scene for sub-second initial paint
const HeroScene = lazy(() => import('../../components/3d/HeroScene.jsx'))

const businessProblems = [
  {
    problem: 'Business has no professional website or looks outdated',
    solution: 'Custom React & Vite website development establishing corporate trust and mobile speed.',
    link: '/services/web-development',
  },
  {
    problem: 'Manual operational bottlenecks & repetitive paperwork',
    solution: 'Custom software engineering and automated workflow integration.',
    link: '/services/custom-software-development',
  },
  {
    problem: 'Customer leads are lost due to delayed follow-ups',
    solution: 'Tailored CRM pipelines with instant WhatsApp notifications and rep tracking.',
    link: '/services/crm-development',
  },
  {
    problem: 'Poor Google search rankings & missing from local map pack',
    solution: 'Technical SEO and Local Google Business Profile optimization in Coimbatore & Tamil Nadu.',
    link: '/services/local-seo',
  },
  {
    problem: 'Online store has high checkout drop-offs & payment failures',
    solution: 'High-speed ecommerce architecture with 1-click UPI & automated shipping sync.',
    link: '/services/ecommerce-website-development',
  },
  {
    problem: 'Slow mobile loading speeds & high visitor bounce rates',
    solution: 'Modern React architecture and Core Web Vitals optimization for sub-second mobile performance.',
    link: '/services/website-redesign',
  },
]

const developmentStages = [
  {
    num: '01',
    title: 'Discovery & Requirements',
    desc: 'Audit business objectives, buyer personas, technical requirements, and deliverable milestones.',
  },
  {
    num: '02',
    title: 'Strategy & Architecture',
    desc: 'Blueprint data schemas, user journey wireframes, API contracts, and technology stack selection.',
  },
  {
    num: '03',
    title: 'UI/UX Design',
    desc: 'High-contrast, brand-aligned interfaces designed for rapid customer comprehension and conversions.',
  },
  {
    num: '04',
    title: 'Development',
    desc: 'Component-driven engineering using clean, modular code without unneeded dependencies.',
  },
  {
    num: '05',
    title: 'Testing & Optimization',
    desc: 'Cross-browser verification, Core Web Vitals performance tuning, and security penetration checks.',
  },
  {
    num: '06',
    title: 'Deployment & Support',
    desc: 'Zero-downtime production cutover, search console submission, and ongoing SLA maintenance.',
  },
]

const whyChooseUsPoints = [
  {
    icon: Cpu,
    title: 'Business-Oriented Development',
    desc: 'We write code that solves real operational bottlenecks and generates measurable revenue, not vanity animations.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Communication',
    desc: 'Direct access to senior developers, transparent milestone tracking, and regular sprint progress demos.',
  },
  {
    icon: Zap,
    title: 'Performance-Focused Architecture',
    desc: 'Sub-second page speeds, mobile-first responsiveness, and clean code targeting 90+ Lighthouse scores.',
  },
  {
    icon: Layers,
    title: 'Scalable Software Foundation',
    desc: 'Modular components and normalized relational schemas that grow effortlessly with your business volume.',
  },
  {
    icon: Search,
    title: 'SEO-Ready from Day 1',
    desc: 'Built-in JSON-LD structured schema, canonicals, Open Graph, and search-optimized internal link structures.',
  },
  {
    icon: Clock,
    title: 'Long-Term Technical Support',
    desc: 'Proactive 24/7 uptime monitoring, weekly encrypted backups, and guaranteed SLA incident assistance.',
  },
]

const homeFaqs = [
  {
    q: 'How much does custom website development cost in Coimbatore?',
    a: 'Typical corporate and business websites range from ₹15,000 to ₹65,000 depending on complexity and features. Custom web applications and software systems are scoped based on specific requirements.',
  },
  {
    q: 'What is your typical project delivery timeline?',
    a: 'Corporate websites typically take 2 to 4 weeks. Custom software, CRM platforms, and ecommerce stores take 4 to 8 weeks depending on database schemas and integrations.',
  },
  {
    q: 'What technology stack do you specialize in?',
    a: 'We specialize in React.js, Vite, Node.js, Express, PostgreSQL, WordPress/WooCommerce, and RESTful API integrations.',
  },
  {
    q: 'Do you provide website maintenance after launch?',
    a: 'Yes. We offer annual maintenance contracts (AMC) covering 24/7 uptime monitoring, security patches, regular backups, and content updates.',
  },
  {
    q: 'Can you integrate our website with WhatsApp and our internal CRM?',
    a: 'Yes. Every project includes direct WhatsApp click-to-chat triggers, automated email alerts, and webhook pipelines into Google Sheets or your CRM.',
  },
  {
    q: 'Do you guarantee #1 rankings for SEO?',
    a: 'No ethical agency guarantees #1 rankings because search algorithms constantly evolve. We guarantee code-level technical SEO excellence, fast speed, and commercial keyword targeting.',
  },
  {
    q: 'Who owns the intellectual property and source code?',
    a: 'You do. Next Gen Crafter transfers 100% full intellectual property and source code ownership to your company upon final payment.',
  },
  {
    q: 'What are your payment terms?',
    a: 'Our standard terms are milestone-based: 40% project kickoff, 30% upon design & architecture approval, and 30% upon final UAT approval and launch.',
  },
]

const capabilityTickerItems = [
  'React 19 & Vite Architecture',
  'Custom CRM & ERP Engineering',
  'High-Speed D2C Ecommerce',
  'Business Workflow Automation',
  'Technical SEO & Local Map Pack',
  'REST API & Webhook Pipelines',
  'Sub-Second Core Web Vitals',
  '100% Source Code & IP Ownership',
]

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null)
  const scrollBarRef = useRef(null)
  const heroVisualRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0

        if (scrollBarRef.current) {
          scrollBarRef.current.style.transform = `scaleX(${progress})`
        }

        if (!prefersReducedMotion && heroVisualRef.current && scrollTop < 850) {
          heroVisualRef.current.style.transform = `translate3d(0, ${scrollTop * 0.14}px, 0)`
        }
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx)
  }

  return (
    <PageShell>
      {/* Top Scroll Progress Bar */}
      <div className="home-scroll-progress-track" aria-hidden="true">
        <div ref={scrollBarRef} className="home-scroll-progress-bar" />
      </div>
      {/* Dynamic SEO Meta */}
      <SEO
        title="Web & Software Development Coimbatore | Next Gen Crafter"
        description="We design and develop high-performance websites, custom software, CRM systems, and business automation solutions in Coimbatore, Tamil Nadu."
        canonical="/"
      />

      {/* Global JSON-LD Schemas */}
      <GlobalSiteSchemas />

      {/* =========================================================
          SECTION 2: HERO SECTION (Dark Premium Theme with 3D Core)
      ========================================================= */}
      <section className="hero-master" aria-labelledby="hero-main-heading">
        {/* Ambient Animated Orbs */}
        <div className="hero-aurora-glow hero-aurora-1" aria-hidden="true" />
        <div className="hero-aurora-glow hero-aurora-2" aria-hidden="true" />
        <div className="hero-grid-bg" aria-hidden="true" />

        <Container>
          <div className="hero-layout">
            <div className="hero-copy">
              {/* Small Label Pill */}
              <div className="hero-live-pill hero-entrance-badge">
                <span className="live-beacon-wrap">
                  <span className="live-beacon-dot" />
                  <span className="live-beacon-ring" />
                </span>
                <span>Web Development • Software Engineering • Digital Growth</span>
              </div>

              <h1 id="hero-main-heading" className="hero-entrance-title">
                Building Digital Experiences. <span>Engineering Business Growth.</span>
              </h1>
              <p className="hero-lead-text hero-entrance-lead">
                We engineer high-performance websites, scalable software applications and intelligent digital solutions that help businesses grow.
              </p>

              <div className="hero-cta-group hero-entrance-cta">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  <span>Start Your Project</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link to="/work" className="btn btn-secondary btn-lg">
                  <span>Explore Our Work</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="hero-trust-badges hero-entrance-trust">
                <div className="trust-badge-item">
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>React 19 & Node.js</span>
                </div>
                <div className="trust-badge-item">
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>Sub-Second Performance Target</span>
                </div>
                <div className="trust-badge-item">
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>100% Code & IP Ownership</span>
                </div>
              </div>
            </div>

            {/* Custom Interactive 3D Engineering Object */}
            <div
              ref={heroVisualRef}
              className="hero-3d-visual-container hero-entrance-panel"
              aria-label="Interactive 3D Engineering Structure"
            >
              <Suspense fallback={<SceneFallback />}>
                <HeroScene />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================
          INFINITE SCROLLING CAPABILITY MARQUEE TICKER
      ========================================================= */}
      <div className="capability-marquee-banner" aria-label="Core Engineering Capabilities">
        <div className="capability-marquee-track">
          {[...capabilityTickerItems, ...capabilityTickerItems].map((label, idx) => (
            <div key={idx} className="capability-marquee-item">
              <span className="capability-marquee-dot" aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================
          SECTION 3: TRUST AND EXPERTISE (Verified Indicators)
      ========================================================= */}
      <section className="trust-strip-section" aria-label="Company Capabilities">
        <Container>
          <RevealOnScroll animation="fade-up" stagger={true}>
            <div className="trust-strip-grid">
              <div className="trust-stat-box">
                <span className="trust-stat-title">Full-Stack Capability</span>
                <span className="trust-stat-desc">React, Vite, Node.js, Express & PostgreSQL architectures.</span>
              </div>
              <div className="trust-stat-box">
                <span className="trust-stat-title">Verified Portfolio</span>
                <span className="trust-stat-desc">Live production systems across construction, retail & resale.</span>
              </div>
              <div className="trust-stat-box">
                <span className="trust-stat-title">Tamil Nadu Coverage</span>
                <span className="trust-stat-desc">Active business engagements in Coimbatore, Tiruppur, Pollachi & Chennai.</span>
              </div>
              <div className="trust-stat-box">
                <span className="trust-stat-title">Direct Communication</span>
                <span className="trust-stat-desc">Dedicated senior technical engineers on every project.</span>
              </div>
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      {/* =========================================================
          SECTION 4: CORE SERVICES (3 Major Divisions)
      ========================================================= */}
      <section className="core-services-section" aria-labelledby="core-services-heading">
        <Container>
          <RevealOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">Service Architecture</span>
              <h2 id="core-services-heading">Three Specialized Engineering Divisions</h2>
              <p>
                We design and develop high-performance websites, custom software, and digital solutions that help businesses operate efficiently and scale with confidence.
              </p>
            </div>
          </RevealOnScroll>

          {/* Interactive 3D Architecture Visual Cards */}
          <RevealOnScroll animation="fade-up" delay={80}>
            <ServiceCards3D />
          </RevealOnScroll>

          {/* Division A: Web Development */}
          <div className="service-division-wrap">
            <RevealOnScroll animation="fade-up">
              <div className="division-header">
                <div className="division-title-group">
                  <span className="badge badge-primary">Division A</span>
                  <h3>Web Development</h3>
                </div>
                <p className="division-desc">
                  Fast, responsive websites and web applications engineered with modern React and clean CSS architecture.
                </p>
              </div>
            </RevealOnScroll>
            <RevealOnScroll animation="fade-up" stagger={true}>
              <div className="service-cards-grid">
              <Link to="/services/web-development" className="service-item-card spotlight-card">
                <div>
                  <h4>Web Development Company</h4>
                  <p>End-to-end modern website development engineered with React, Vite, and Node.js.</p>
                </div>
                <span className="service-card-footer">Explore Web Development →</span>
              </Link>

              <Link to="/services/business-website-development" className="service-item-card spotlight-card">
                <div>
                  <h4>Business Website Development</h4>
                  <p>Corporate and SME business websites that project authority and capture qualified enquiries.</p>
                </div>
                <span className="service-card-footer">Explore Business Websites →</span>
              </Link>

              <Link to="/services/ecommerce-website-development" className="service-item-card spotlight-card">
                <div>
                  <h4>Ecommerce Development</h4>
                  <p>Scalable WooCommerce & custom online stores optimized for fast 1-click UPI checkout.</p>
                </div>
                <span className="service-card-footer">Explore Ecommerce →</span>
              </Link>

              <Link to="/services/custom-web-applications" className="service-item-card spotlight-card">
                <div>
                  <h4>Custom Web Applications</h4>
                  <p>Bespoke web applications with complex business logic, portals, and dashboards.</p>
                </div>
                <span className="service-card-footer">Explore Web Applications →</span>
              </Link>

              <Link to="/services/website-redesign" className="service-item-card spotlight-card">
                <div>
                  <h4>Website Redesign</h4>
                  <p>Modernizing outdated websites for higher speed, mobile UX, and organic SEO ranking.</p>
                </div>
                <span className="service-card-footer">Explore Redesign →</span>
              </Link>

              <Link to="/services/website-maintenance" className="service-item-card spotlight-card">
                <div>
                  <h4>Website Maintenance</h4>
                  <p>Continuous security patches, uptime monitoring, speed tuning, and content updates.</p>
                </div>
                <span className="service-card-footer">Explore Maintenance →</span>
              </Link>
            </div>
            </RevealOnScroll>
          </div>

          {/* Division B: Software Development */}
          <div className="service-division-wrap">
            <RevealOnScroll animation="fade-up">
              <div className="division-header">
                <div className="division-title-group">
                  <span className="badge badge-primary">Division B</span>
                  <h3>Software Development</h3>
                </div>
                <p className="division-desc">
                  Custom software engineering, workflow automation, and internal systems that streamline operations.
                </p>
              </div>
            </RevealOnScroll>
            <RevealOnScroll animation="fade-up" stagger={true}>
              <div className="service-cards-grid">
              <Link to="/services/software-development" className="service-item-card spotlight-card">
                <div>
                  <h4>Software Development Company</h4>
                  <p>Bespoke enterprise and SME software architecture built for long-term scalability.</p>
                </div>
                <span className="service-card-footer">Explore Software Company →</span>
              </Link>

              <Link to="/services/custom-software-development" className="service-item-card spotlight-card">
                <div>
                  <h4>Custom Software Development</h4>
                  <p>Tailor-made software solutions designed specifically around your operational processes.</p>
                </div>
                <span className="service-card-footer">Explore Custom Software →</span>
              </Link>

              <Link to="/services/crm-development" className="service-item-card spotlight-card">
                <div>
                  <h4>CRM Development</h4>
                  <p>Custom CRM and lead management platforms that prevent lost deals and streamline sales.</p>
                </div>
                <span className="service-card-footer">Explore CRM Systems →</span>
              </Link>

              <Link to="/services/business-automation" className="service-item-card spotlight-card">
                <div>
                  <h4>Business Automation</h4>
                  <p>Automating repetitive workflows, notifications, invoices, and data synchronizations.</p>
                </div>
                <span className="service-card-footer">Explore Automation →</span>
              </Link>

              <Link to="/services/api-integration" className="service-item-card spotlight-card">
                <div>
                  <h4>API Integration</h4>
                  <p>Seamless integration between payment gateways, ERPs, CRMs, WhatsApp, and third-party tools.</p>
                </div>
                <span className="service-card-footer">Explore API Integration →</span>
              </Link>

              <Link to="/services/saas-application-development" className="service-item-card spotlight-card">
                <div>
                  <h4>SaaS Application Development</h4>
                  <p>Multi-tenant cloud applications, subscription billing, and MVP development for startups.</p>
                </div>
                <span className="service-card-footer">Explore SaaS Development →</span>
              </Link>
            </div>
            </RevealOnScroll>
          </div>

          {/* Division C: Digital Growth */}
          <div className="service-division-wrap" style={{ marginBottom: 0 }}>
            <RevealOnScroll animation="fade-up">
              <div className="division-header">
                <div className="division-title-group">
                  <span className="badge badge-accent">Division C (Supporting)</span>
                  <h3>Digital Growth & SEO</h3>
                </div>
                <p className="division-desc">
                  Search visibility and local discovery that channel verified customer demand directly into your digital systems.
                </p>
              </div>
            </RevealOnScroll>
            <RevealOnScroll animation="fade-up" stagger={true}>
              <div className="service-cards-grid">
              <Link to="/services/digital-growth" className="service-item-card spotlight-card">
                <div>
                  <h4>Digital Growth Services</h4>
                  <p>Holistic growth frameworks aligning technology, UX, and acquisition channels.</p>
                </div>
                <span className="service-card-footer">Explore Growth Services →</span>
              </Link>

              <Link to="/services/seo" className="service-item-card spotlight-card">
                <div>
                  <h4>Technical SEO Services</h4>
                  <p>Technical and on-page search engine optimization to capture high-intent commercial queries.</p>
                </div>
                <span className="service-card-footer">Explore SEO Services →</span>
              </Link>

              <Link to="/services/local-seo" className="service-item-card spotlight-card">
                <div>
                  <h4>Local SEO Services</h4>
                  <p>Dominating local search in Coimbatore, Tiruppur, Chennai, and Tamil Nadu markets.</p>
                </div>
                <span className="service-card-footer">Explore Local SEO →</span>
              </Link>

              <Link to="/services/digital-marketing" className="service-item-card spotlight-card">
                <div>
                  <h4>Digital Marketing</h4>
                  <p>Performance marketing and conversion rate optimization that lower cost-per-acquisition.</p>
                </div>
                <span className="service-card-footer">Explore Marketing →</span>
              </Link>

              <Link to="/services/google-business-profile" className="service-item-card spotlight-card">
                <div>
                  <h4>Google Business Profile</h4>
                  <p>Optimizing Google Maps listings, review flows, and local pack visibility.</p>
                </div>
                <span className="service-card-footer">Explore Google Profile →</span>
              </Link>

              <Link to="/free-website-audit" className="service-item-card service-audit-card spotlight-card">
                <div>
                  <span className="service-audit-pill">Complimentary Review</span>
                  <h4>Free Website Audit</h4>
                  <p>Receive a comprehensive manual technical review covering speed, mobile UX, and SEO.</p>
                </div>
                <span className="service-card-footer">Request Free Audit Report →</span>
              </Link>
            </div>
            </RevealOnScroll>
          </div>
        </Container>
      </section>

      {/* =========================================================
          SECTION 5: BUSINESS PROBLEMS WE SOLVE
      ========================================================= */}
      <section className="problems-section" aria-labelledby="problems-heading">
        <Container>
          <RevealOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow eyebrow-dark">Practical Solutions</span>
              <h2 id="problems-heading">Business Challenges We Solve With Technology</h2>
              <p>
                We bridge the gap between complex software engineering and practical business outcomes.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll animation="fade-up" stagger={true}>
            <div className="problem-solution-grid">
              {businessProblems.map((item, idx) => (
                <div key={idx} className="problem-solution-card spotlight-card">
                  <div className="ps-challenge-block">
                    <div className="ps-block-header">
                      <span className="ps-index-tag">0{idx + 1}</span>
                      <span className="ps-badge-problem">Challenge</span>
                    </div>
                    <h4 className="ps-challenge-title">{item.problem}</h4>
                  </div>

                  <div className="ps-solution-box">
                    <span className="ps-badge-solution">Engineered Solution</span>
                    <p className="ps-solution-desc">{item.solution}</p>
                  </div>

                  <Link to={item.link} className="ps-card-link">
                    <span>Explore Solution</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      {/* =========================================================
          SECTION 6: TECHNOLOGY STACK (Interactive 3D Technology Orbit)
      ========================================================= */}
      <section className="tech-stack-section" aria-labelledby="tech-stack-heading">
        <Container>
          <RevealOnScroll animation="fade-up">
            <div className="section-header text-center">
              <span className="eyebrow">Capability Stack</span>
              <h2 id="tech-stack-heading">Modern Technologies We Genuinely Use & Support</h2>
              <p>
                We avoid bloated templates. Our systems are engineered using battle-tested modern web frameworks and reliable relational backends.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll animation="fade-up" delay={120}>
            <TechnologyOrbit />
          </RevealOnScroll>
        </Container>
      </section>

      {/* =========================================================
          SECTION 7: FEATURED PORTFOLIO (Verified Projects)
      ========================================================= */}
      <section className="portfolio-home-section" aria-labelledby="portfolio-heading">
        <Container>
          <RevealOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">Verified Projects</span>
              <h2 id="portfolio-heading">Selected Work Delivered for Real Businesses</h2>
              <p>
                Explore verified project references across construction, specialized resale, and home services.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll animation="fade-up" stagger={true}>
            <div className="portfolio-cards-grid">
              {portfolioData.map((project) => (
                <article key={project.slug} className="portfolio-home-card spotlight-card">
                  <div className="portfolio-card-header">
                    <span className="portfolio-industry-tag">{project.industry}</span>
                    <h3 className="portfolio-client-title">{project.name}</h3>
                  </div>
                  <div className="portfolio-card-body">
                    <div className="portfolio-detail-item">
                      <strong>Challenge:</strong>
                      <p>{project.challenge}</p>
                    </div>
                    <div className="portfolio-detail-item">
                      <strong>Solution:</strong>
                      <p>{project.solution}</p>
                    </div>
                    <div className="portfolio-detail-item">
                      <strong>Technologies Used:</strong>
                      <p>{project.technologies.join(' • ')}</p>
                    </div>
                  </div>
                  <div className="portfolio-card-actions">
                    <Link to={`/work/${project.slug}`} style={{ color: 'var(--color-accent)', fontWeight: 700, fontSize: '0.88rem' }}>
                      View Case Study →
                    </Link>
                    {project.website && (
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}
                      >
                        <span>Live Site</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </RevealOnScroll>

          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <Link to="/work" className="btn btn-outline-dark">
              <span>View All Case Studies</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* =========================================================
          SECTION 8: DEVELOPMENT PROCESS (6 Stages)
      ========================================================= */}
      <section className="process-section" aria-labelledby="process-heading">
        <Container>
          <RevealOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">Methodology</span>
              <h2 id="process-heading">Our 6-Stage Engineering Process</h2>
              <p>
                A disciplined, predictable roadmap from initial discovery to production launch and ongoing SLA maintenance.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll animation="fade-up" stagger={true}>
            <div className="process-grid">
              {developmentStages.map((stage) => (
                <div key={stage.num} className="process-step-box spotlight-card">
                  <span className="process-num">{stage.num}</span>
                  <h4>{stage.title}</h4>
                  <p>{stage.desc}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      {/* =========================================================
          SECTION 9: WHY CHOOSE US?
      ========================================================= */}
      <section className="why-us-section" aria-labelledby="why-heading">
        <Container>
          <RevealOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow eyebrow-dark">Value Proposition</span>
              <h2 id="why-heading">Why Growing Businesses Partner With Us</h2>
              <p>
                We reject the agency model of bloated retainers and junior freelancers. We act as your dedicated technical engineering arm.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll animation="fade-up" stagger={true}>
            <div className="why-grid">
              {whyChooseUsPoints.map((point) => {
                const IconComp = point.icon
                return (
                  <div key={point.title} className="why-card spotlight-card">
                    <div className="why-card-icon">
                      <IconComp size={22} aria-hidden="true" />
                    </div>
                    <h4>{point.title}</h4>
                    <p>{point.desc}</p>
                  </div>
                )
              })}
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      {/* =========================================================
          SECTION 10: INDUSTRY SOLUTIONS
      ========================================================= */}
      <section className="industry-home-section" aria-labelledby="industry-heading">
        <Container>
          <RevealOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">Industry Focus</span>
              <h2 id="industry-heading">Domain-Specific Technology Solutions</h2>
              <p>
                Specialized web portals, quote calculators, and lead management systems engineered for distinct industry verticals.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll animation="fade-up" stagger={true}>
            <div className="industry-cards-grid">
              {siteConfig.industries.map((ind) => (
                <Link key={ind.slug} to={ind.path} className="industry-home-card spotlight-card">
                  <div>
                    <h4>{ind.title}</h4>
                    <p>{ind.shortDesc}</p>
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-accent)' }}>
                    View Sector Solution →
                  </span>
                </Link>
              ))}
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      {/* =========================================================
          SECTION 11: INTEGRITY & PARTNERSHIP COMMITMENT
      ========================================================= */}
      <section className="integrity-section" aria-label="Our Commitment to Truth in Advertising">
        <Container>
          <RevealOnScroll animation="scale-reveal">
            <div className="integrity-box">
              <div style={{ flexShrink: 0 }}>
                <ShieldCheck size={52} color="#D97706" aria-hidden="true" />
              </div>
              <div className="integrity-text">
                <h3>Our Commitment to Direct, Authentic Partnership</h3>
                <p>
                  Next Gen Crafter Technologies operates on strict technical integrity. We do not invent company statistics, fabricate customer counts, or display fake client ratings. We earn our reputation through clean code, verifiable project delivery, and transparent business communication.
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      {/* =========================================================
          SECTION 12: INSIGHTS & PRACTICAL GUIDES
      ========================================================= */}
      <section className="insights-home-section" aria-labelledby="insights-heading">
        <Container>
          <RevealOnScroll animation="fade-up">
            <div className="section-header">
              <span className="eyebrow">Knowledge & Guidance</span>
              <h2 id="insights-heading">Engineering & Digital Growth Insights</h2>
              <p>
                Practical technical articles and business guides helping founders and managers make informed technology decisions.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll animation="fade-up" stagger={true}>
            <div className="insights-grid">
              {insightsData.slice(0, 3).map((article) => (
                <Link key={article.slug} to={`/blog/${article.slug}`} className="insight-home-card spotlight-card">
                  <div>
                    <span className="insight-category-tag">{article.category}</span>
                    <h4>{article.title}</h4>
                    <p>{article.excerpt}</p>
                  </div>
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--color-accent)' }}>
                    Read Full Guide ({article.readTime}) →
                  </span>
                </Link>
              ))}
            </div>
          </RevealOnScroll>

          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <Link to="/blog" className="btn btn-outline-dark">
              <span>Explore All Insights & Guides</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* =========================================================
          SECTION 13: FAQS (Accordion)
      ========================================================= */}
      <section className="faq-section" aria-labelledby="faq-heading">
        <Container>
          <RevealOnScroll animation="fade-up">
            <div className="section-header text-center">
              <span className="eyebrow">Clarifications</span>
              <h2 id="faq-heading">Frequently Asked Questions</h2>
              <p>
                Straightforward answers regarding pricing, development timelines, technology stacks, and maintenance terms.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll animation="fade-up" delay={120}>
            <div className="faq-accordion-list">
              {homeFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={idx} className={`faq-accordion-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-question-btn"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={20}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'none',
                          transition: 'transform var(--transition-fast)',
                          color: isOpen ? 'var(--color-accent)' : 'inherit',
                        }}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="faq-answer-panel">
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      {/* =========================================================
          SECTION 14: FINAL CALL TO ACTION (Cinematic 3D Glow Experience)
      ========================================================= */}
      <section className="final-cta-section" aria-labelledby="final-cta-title">
        {/* 3D Atmospheric Glowing Rings & Geometric Backdrop */}
        <div className="final-cta-3d-backdrop" aria-hidden="true">
          <div className="final-cta-ring-3d" />
          <div className="final-cta-ring-3d ring-outer" />
          <div className="final-cta-geo-core" />
        </div>

        <Container>
          <RevealOnScroll animation="fade-up">
            <div className="final-cta-box">
              <span className="eyebrow" style={{ color: 'rgba(255, 255, 255, 0.95)' }}>Start Your Growth Journey</span>
              <h2 id="final-cta-title">Have a Business Idea? Let’s Build Something That Works.</h2>
              <p>
                Whether you need a high-converting business website, custom operational software, or a free technical website audit, our Coimbatore engineering team is ready to assist.
              </p>
              <div className="final-cta-buttons">
                <Link to="/contact" className="btn btn-accent btn-lg">
                  <span>Start Your Project</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-white btn-lg"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Talk to Our Team</span>
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </Container>
      </section>
    </PageShell>
  )
}
