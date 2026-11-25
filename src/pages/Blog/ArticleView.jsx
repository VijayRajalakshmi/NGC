import { Link } from 'react-router-dom'
import { ArrowRight, Clock, User } from 'lucide-react'
import PageShell from '../../components/common/PageShell.jsx'
import Container from '../../components/common/Container.jsx'
import Breadcrumb from '../../components/common/Breadcrumb.jsx'
import SEO from '../../components/seo/SEO.jsx'
import { BreadcrumbSchema, ArticleSchema } from '../../components/seo/StructuredData.jsx'
import ProjectEnquiryForm from '../../components/forms/ProjectEnquiryForm.jsx'
import insightsData from '../../data/insightsData.js'

export default function ArticleView({ article }) {
  if (!article) {
    return (
      <PageShell>
        <Container style={{ paddingBlock: '6rem', textAlign: 'center' }}>
          <h2>Article Not Found</h2>
          <Link to="/blog" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            Back to Insights
          </Link>
        </Container>
      </PageShell>
    )
  }

  const {
    slug,
    title,
    category,
    readTime,
    date,
    author,
    metaTitle,
    metaDescription,
    excerpt,
    content,
  } = article

  const breadcrumbs = [
    { label: 'Insights', to: '/blog' },
    { label: title, to: `/blog/${slug}` },
  ]

  const relatedArticles = insightsData.filter((a) => a.slug !== slug).slice(0, 2)

  // Quick formatted markdown parser for headers, bullet points, and tables
  const renderFormattedContent = (rawText) => {
    return rawText
      .split('\n')
      .map((line, idx) => {
        const trimmed = line.trim()
        if (trimmed.startsWith('### ')) {
          return <h3 key={idx} style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', color: 'var(--color-text-dark)' }}>{trimmed.replace('### ', '')}</h3>
        }
        if (trimmed.startsWith('#### ')) {
          return <h4 key={idx} style={{ fontSize: '1.25rem', marginTop: '1.75rem', marginBottom: '0.65rem', color: 'var(--color-text-dark)' }}>{trimmed.replace('#### ', '')}</h4>
        }
        if (trimmed.startsWith('- ')) {
          return (
            <li key={idx} style={{ marginLeft: '1.5rem', marginBottom: '0.5rem', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>
              {trimmed.replace('- ', '')}
            </li>
          )
        }
        if (trimmed.startsWith('1. ') || trimmed.startsWith('2. ') || trimmed.startsWith('3. ') || trimmed.startsWith('4. ') || trimmed.startsWith('5. ') || trimmed.startsWith('6. ')) {
          return (
            <li key={idx} style={{ marginLeft: '1.5rem', marginBottom: '0.65rem', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>
              {trimmed.replace(/^[0-9]\.\s*/, '')}
            </li>
          )
        }
        if (trimmed === '---') {
          return <hr key={idx} style={{ border: 'none', borderTop: '1px solid var(--color-light-border)', marginBlock: '2.5rem' }} />
        }
        if (trimmed === '') {
          return null
        }
        return (
          <p key={idx} style={{ fontSize: '1.05rem', lineHeight: 1.75, color: 'var(--color-text-secondary)', marginBottom: '1.25rem' }}>
            {line}
          </p>
        )
      })
  }

  return (
    <PageShell>
      <SEO
        title={metaTitle}
        description={metaDescription}
        canonical={`/blog/${slug}`}
        type="article"
        publishedTime="2026-11-15"
        author={author}
      />
      <BreadcrumbSchema items={breadcrumbs} />
      <ArticleSchema
        title={title}
        description={metaDescription}
        path={`/blog/${slug}`}
        publishedTime="2026-11-15"
        author={author}
      />

      <article>
        {/* Header */}
        <section className="subpage-hero" style={{ paddingTop: 'clamp(3rem, 6vw, 5rem)', paddingBottom: 'clamp(3.5rem, 6vw, 5rem)' }}>
          <Container>
            <Breadcrumb items={breadcrumbs} />
            <div style={{ maxWidth: '860px' }}>
              <span className="badge badge-primary" style={{ marginBottom: '0.85rem' }}>{category}</span>
              <h1 style={{ color: 'var(--color-text-primary)', fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.15, marginBottom: '1.25rem' }}>
                {title}
              </h1>
              <p className="lead" style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
                {excerpt}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontSize: '0.85rem', color: 'var(--color-text-muted)', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <User size={15} />
                  {author}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Clock size={15} />
                  {readTime}
                </span>
                <span>{date}</span>
              </div>
            </div>
          </Container>
        </section>

        {/* Content Body */}
        <section className="page-section" style={{ backgroundColor: 'var(--color-white)' }}>
          <Container>
            <div style={{ maxWidth: '780px', marginInline: 'auto' }}>
              <div className="article-body-content">
                {renderFormattedContent(content)}
              </div>

              {/* Author & Share Box */}
              <div
                style={{
                  marginTop: '4rem',
                  padding: '2rem',
                  backgroundColor: 'var(--color-light-bg)',
                  border: '1px solid var(--color-light-border)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1.5rem',
                }}
              >
                <div>
                  <strong style={{ fontSize: '1.05rem', color: 'var(--color-text-dark)', display: 'block' }}>Published by Next Gen Crafter Technical Team</strong>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    Engineering high-performance web systems and software in Coimbatore, Tamil Nadu.
                  </p>
                </div>
                <Link to="/contact" className="btn btn-primary btn-sm">
                  <span>Discuss Your Project</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              {/* Related Articles */}
              <div style={{ marginTop: '4rem' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Related Business Guides</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={`/blog/${rel.slug}`}
                      style={{
                        padding: '1.5rem',
                        border: '1px solid var(--color-light-border)',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-light-bg)',
                        textDecoration: 'none',
                        display: 'block',
                      }}
                    >
                      <span className="badge badge-accent" style={{ marginBottom: '0.5rem' }}>{rel.category}</span>
                      <h4 style={{ fontSize: '1.1rem', color: 'var(--color-text-dark)', margin: '0.35rem 0' }}>{rel.title}</h4>
                      <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', margin: 0 }}>{rel.readTime}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>
      </article>

      {/* Conversion Section */}
      <section className="page-section section-soft">
        <Container>
          <div style={{ maxWidth: '820px', marginInline: 'auto' }}>
            <div className="section-header text-center">
              <span className="eyebrow">Practical Next Step</span>
              <h2>Need Technical Advice for Your Project?</h2>
              <p>
                Our senior engineering team provides direct technical consultation for companies evaluating websites or software revamps.
              </p>
            </div>
            <ProjectEnquiryForm darkMode={false} defaultService={`Inquiry via blog guide: ${title}`} />
          </div>
        </Container>
      </section>
    </PageShell>
  )
}
