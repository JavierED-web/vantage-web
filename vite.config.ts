import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/data/projects'

/**
 * SEO en build: genera robots.txt y sitemap.xml e inserta la URL canónica.
 * El dominio sale de VITE_SITE_URL o, en Netlify, de la variable URL que la
 * plataforma define automáticamente al compilar. Sin dominio no se genera el
 * sitemap (necesita URLs absolutas) y la canónica se fija en el navegador.
 */
function seoFiles(siteUrl: string): Plugin {
  const routes = ['/', ...projects.map((p) => `/demos/${p.slug}`), '/menu/casa-aurora']
  return {
    name: 'vantage-seo-files',
    transformIndexHtml(html) {
      if (!siteUrl) return html
      return html.replace(
        '<!-- seo:canonical -->',
        `<link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />`,
      )
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(siteUrl ? ['', `Sitemap: ${siteUrl}/sitemap.xml`] : [])].join('\n')
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots + '\n' })
      if (!siteUrl) return
      const today = new Date().toISOString().slice(0, 10)
      const urls = routes
        .map((r) => `  <url>\n    <loc>${siteUrl}${r}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r === '/' ? '1.0' : '0.6'}</priority>\n  </url>`)
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || process.env.URL || '').replace(/\/+$/, '')
  return {
    plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
  }
})
