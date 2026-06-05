import { Helmet } from 'react-helmet-async'

type SeoProps = {
  title: string
  description?: string
  /** Path appended to the canonical origin, e.g. `/catalog`. */
  path?: string
  noindex?: boolean
}

const SITE_NAME = 'Pragati Impressions'
const SITE_ORIGIN = 'https://pragati-impressions.com'
const DEFAULT_DESCRIPTION =
  'Pragati Impressions crafts illuminated LED badges, pendants, conference pins, and event branding hand-finished in India and shipped worldwide.'

export default function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  noindex = false,
}: SeoProps) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} — ${SITE_NAME}`
  const canonical = `${SITE_ORIGIN}${path}`

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}
