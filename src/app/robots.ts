import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/src/utils/site-config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/login', '/register', '/terms', '/privacy'],
      disallow: ['/home', '/form/edit', '/form/preview', '/forgot', '/reset', '/form/respond'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
