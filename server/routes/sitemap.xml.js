import products from '~/data/products'

// The list of pages for search engines. New products are added automatically.
export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const pages = ['/', ...products.map((product) => `/product/${product.id}`)]
  const urls = pages.map((page) => `  <url><loc>${siteUrl}${page}</loc></url>`).join('\n')

  setHeader(event, 'Content-Type', 'application/xml')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
})
