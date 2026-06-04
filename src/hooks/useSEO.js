import { useEffect } from 'react'

const BASE_URL = 'https://www.meddata.com.tr'
const DEFAULT_IMAGE = `${BASE_URL}/og-image.png`

export function useSEO({ title, description, ogImage, path = '' }) {
  useEffect(() => {
    // Page title
    document.title = title

    // HTML lang
    document.documentElement.lang = title.includes('MedData') && !title.includes('|')
      ? 'tr'
      : document.documentElement.lang

    const set = (selector, attr, value, isProperty = false) => {
      let el = document.querySelector(selector)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(isProperty ? 'property' : 'name', attr)
        document.head.appendChild(el)
      }
      el.setAttribute('content', value)
    }

    const url = `${BASE_URL}${path}`
    const image = ogImage || DEFAULT_IMAGE

    // Standard meta
    set('meta[name="description"]',  'description', description)

    // Open Graph
    set('meta[property="og:title"]',       'og:title',       title,       true)
    set('meta[property="og:description"]', 'og:description', description, true)
    set('meta[property="og:url"]',         'og:url',         url,         true)
    set('meta[property="og:image"]',       'og:image',       image,       true)

    // Twitter Card
    set('meta[name="twitter:title"]',       'twitter:title',       title)
    set('meta[name="twitter:description"]', 'twitter:description', description)
    set('meta[name="twitter:image"]',       'twitter:image',       image)

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', url)
  }, [title, description, ogImage, path])
}
