import { Helmet } from 'react-helmet-async';
import { COMPANY } from '../../config/company';

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Per-page SEO metadata manager using react-helmet-async.
 * Sets title, meta description, Open Graph, Twitter Card, canonical link,
 * and Schema.org JSON-LD structured data.
 */
export function SeoHead({
  title,
  description,
  path = '/',
  type = 'website',
  jsonLd,
}: SeoHeadProps) {
  const origin =
    typeof window !== 'undefined' ? window.location.origin : COMPANY.websiteUrl;
  const canonicalUrl = `${origin}${path.startsWith('/') ? path : `/${path}`}`;

  const schemas = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={COMPANY.name} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {schemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
