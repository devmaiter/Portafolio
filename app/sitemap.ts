import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const SITIO = 'https://devmaiter.github.io/Portafolio/'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITIO }, { url: `${SITIO}caso-loop/` }]
}
