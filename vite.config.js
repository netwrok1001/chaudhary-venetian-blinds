import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'

const publicRoutes = ['/', '/shop', '/about', '/projects', '/contact', '/request-quote', '/faq']

function seoFilesPlugin(siteUrl) {
  return {
    name: 'cvb-seo-files',
    apply: 'build',
    async closeBundle() {
      if (!siteUrl) {
        console.warn('[seo] VITE_SITE_URL is unset; sitemap.xml will be generated after the production domain is configured.')
        return
      }

      let siteOrigin
      try {
        const parsedUrl = new URL(siteUrl)
        if (!['http:', 'https:'].includes(parsedUrl.protocol)) throw new Error('Use an HTTP(S) URL.')
        siteOrigin = parsedUrl.origin
      } catch (error) {
        throw new Error(`Invalid VITE_SITE_URL: ${error.message}`)
      }

      const outputDirectory = resolve(process.cwd(), 'dist')
      const sitemapEntries = publicRoutes
        .map((route) => `  <url><loc>${siteOrigin}${route}</loc></url>`)
        .join('\n')
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        sitemapEntries,
        '</urlset>',
        '',
      ].join('\n')

      await mkdir(outputDirectory, { recursive: true })
      await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap)
      await writeFile(
        resolve(outputDirectory, 'robots.txt'),
        `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL: siteUrl } = loadEnv(mode, process.cwd(), 'VITE_')

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
    },
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      seoFilesPlugin(siteUrl?.trim()),
    ],
  }
})
