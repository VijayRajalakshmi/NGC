import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import Breadcrumb from '../../components/common/Breadcrumb.jsx'
import SEO from '../../components/seo/SEO.jsx'
import { BreadcrumbSchema } from '../../components/seo/StructuredData.jsx'
import insightsData from '../../data/insightsData.js'

const categories = [
  'All Guides',
  'Web Development',
  'Software Development',
  'Ecommerce',
  'SEO & Digital Growth',
  'Business Automation',
]

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All Guides')
  const breadcrumbs = [{ label: 'Insights', to: '/blog' }]

  const filteredArticles = selectedCategory === 'All Guides'
    ? insightsData
    : insightsData.filter((a) => a.category === selectedCategory)

  return (
    <PageShell>
      <SEO
        title="Tech Insights & Growth Guides Coimbatore | Next Gen Crafter"
        description="Practical business guides on website development costs in Coimbatore, React vs WordPress, custom CRM systems, and local SEO strategies."
        canonical="/blog"
      />
      <BreadcrumbSchema items={breadcrumbs} />

      {/* Hero */}
      <section className="subpage-hero" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(4rem, 7vw, 6rem)' }}>
        <Container>
          <Breadcrumb items={breadcrumbs} />
          <div style={{ maxWidth: '820px' }}>
            <span className="eyebrow">Practical Guidance</span>
            <h1 style={{ color: 'var(--color-text-primary)', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
              Insights, Technical Guides & Architecture Strategies
            </h1>
            <p className="lead" style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
              Written by full-stack engineers to help business owners, founders, and managers make confident technology investments.
            </p>

            {/* Category Filter Pills */}
            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '0.55rem 1.15rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                    border: '1px solid',
                    backgroundColor: selectedCategory === cat ? 'var(--color-primary)' : 'var(--color-white)',
                    borderColor: selectedCategory === cat ? 'var(--color-primary)' : 'var(--color-border)',
                    color: selectedCategory === cat ? '#FFFFFF' : 'var(--color-text-primary)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Articles Grid */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
        <Container>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2rem' }}>
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                style={{
                  border: '1px solid var(--color-light-border)',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--color-light-bg)',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '1.75rem',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1.1rem' }}>
                    <span className="badge badge-accent" style={{ whiteSpace: 'nowrap', textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.04em' }}>
                      {article.category}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', whiteSpace: 'nowrap' }}>
                      <Clock size={13} aria-hidden="true" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.35, marginBottom: '0.85rem', minHeight: '3.4rem', display: 'flex', alignItems: 'flex-start' }}>
                    <Link to={`/blog/${article.slug}`} style={{ color: 'var(--color-text-dark)', textDecoration: 'none' }}>
                      {article.title}
                    </Link>
                  </h2>

                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--color-text-secondary)',
                      lineHeight: 1.6,
                      marginBottom: '1.5rem',
                      display: '-webkit-box',
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      minHeight: '5.76rem',
                    }}
                  >
                    {article.excerpt}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid var(--color-light-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>{article.date}</span>
                  <Link
                    to={`/blog/${article.slug}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      color: 'var(--color-accent)',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span>Read Article</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
