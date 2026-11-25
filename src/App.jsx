import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ScrollToTop from './components/common/ScrollToTop.jsx'
import EngineeringLoader, { InitialBootLoader } from './components/common/EngineeringLoader.jsx'

// Immediately loaded critical route
import Home from './pages/Home/index.jsx'

// Lazy loaded secondary routes for optimal initial bundle size and Lighthouse performance
const About = lazy(() => import('./pages/About/index.jsx'))
const Services = lazy(() => import('./pages/Services/index.jsx'))
const Work = lazy(() => import('./pages/Work/index.jsx'))
const Industries = lazy(() => import('./pages/Industries/index.jsx'))
const Pricing = lazy(() => import('./pages/Pricing/index.jsx'))
const Blog = lazy(() => import('./pages/Blog/index.jsx'))
const FreeAudit = lazy(() => import('./pages/FreeAudit/index.jsx'))
const Contact = lazy(() => import('./pages/Contact/index.jsx'))
const ContactSuccess = lazy(() => import('./pages/ContactSuccess/index.jsx'))
const NotFound = lazy(() => import('./pages/NotFound/index.jsx'))

// Dynamic Layouts
const ServicePageLayout = lazy(() => import('./components/services/ServicePageLayout.jsx'))
const IndustryPageLayout = lazy(() => import('./components/industries/IndustryPageLayout.jsx'))
const CaseStudyLayout = lazy(() => import('./components/case-studies/CaseStudyLayout.jsx'))
const ArticleView = lazy(() => import('./pages/Blog/ArticleView.jsx'))

// Pure Data
import servicesData from './data/servicesData.js'
import industryData from './data/industryData.js'
import portfolioData from './data/portfolioData.js'
import insightsData from './data/insightsData.js'

export default function App() {
  return (
    <>
      <InitialBootLoader />
      <ScrollToTop />
      <Suspense fallback={<EngineeringLoader mode="route" />}>
        <Routes>
          {/* Core Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/work" element={<Work />} />
          <Route path="/case-studies" element={<Navigate to="/work" replace />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/free-website-audit" element={<FreeAudit />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact-success" element={<ContactSuccess />} />

          {/* 17 Structured Service Routes */}
          {Object.entries(servicesData).map(([slug, service]) => (
            <Route
              key={slug}
              path={`/services/${slug}`}
              element={<ServicePageLayout service={service} />}
            />
          ))}

          {/* 5 Industry Vertical Routes */}
          {Object.entries(industryData).map(([slug, industry]) => (
            <Route
              key={slug}
              path={`/industries/${slug}`}
              element={<IndustryPageLayout industry={industry} />}
            />
          ))}

          {/* Verified Portfolio Case Study Routes */}
          {portfolioData.map((project) => (
            <Route
              key={project.slug}
              path={`/work/${project.slug}`}
              element={<CaseStudyLayout project={project} />}
            />
          ))}

          {/* 10 In-Depth Insights / Blog Articles */}
          {insightsData.map((article) => (
            <Route
              key={article.slug}
              path={`/blog/${article.slug}`}
              element={<ArticleView article={article} />}
            />
          ))}

          {/* Legacy 301 URL Redirection Mappings */}
          <Route path="/blog/website-development-cost-in-chennai" element={<Navigate to="/blog/website-development-cost-in-coimbatore" replace />} />
          <Route path="/blog/local-seo-strategies-chennai-businesses" element={<Navigate to="/blog/local-seo-strategies-coimbatore-businesses" replace />} />
          <Route path="/services/automation" element={<Navigate to="/services/business-automation" replace />} />
          <Route path="/services/mobile-app-development" element={<Navigate to="/services/software-development" replace />} />
          <Route path="/services/security-solutions" element={<Navigate to="/services/custom-software-development" replace />} />
          <Route path="/services/security-auditing" element={<Navigate to="/services/website-maintenance" replace />} />
          <Route path="/services/cctv-installation" element={<Navigate to="/services/software-development" replace />} />
          <Route path="/services/pc-laptop-support" element={<Navigate to="/contact" replace />} />
          <Route path="/services/online-tutoring" element={<Navigate to="/about" replace />} />
          <Route path="/industries/gyms" element={<Navigate to="/industries/ecommerce-retail" replace />} />
          <Route path="/industries/real-estate" element={<Navigate to="/industries/construction-interior-design" replace />} />
          <Route path="/industries/home-services" element={<Navigate to="/industries/construction-interior-design" replace />} />

          {/* 404 Catch-All */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}
