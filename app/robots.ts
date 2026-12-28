// Required by output: 'export' — the route is otherwise treated as dynamic.
export const dynamic = 'force-static'

import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://tacoza.com/sitemap.xml',
  }
}
