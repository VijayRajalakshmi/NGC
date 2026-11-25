import { Helmet } from 'react-helmet-async'
import siteConfig from '../../config/siteConfig.js'

export default function SEO({
  title,
  description,
  canonical,
  image,
  type = 'website',
  noindex = false,
  publishedTime,
  author,
}) {
  const pageTitle = title || siteConfig.seo.defaultTitle
  const pageDescription = description || siteConfig.seo.defaultDescription
  const pageImage = image || siteConfig.seo.defaultImage

  const canonicalUrl = canonical
    ? canonical.startsWith('http')
      ? canonical
      : `${siteConfig.url}${canonical.startsWith('/') ? '' : '/'}${canonical}`
    : siteConfig.url

  const robotsContent = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="robots" content={robotsContent} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:locale" content={siteConfig.seo.locale} />

      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {author && <meta property="article:author" content={author} />}

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={pageImage} />
    </Helmet>
  )
}
