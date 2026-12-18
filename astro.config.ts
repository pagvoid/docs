import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightThemeBlack from 'starlight-theme-black'

const faviconVersion = createHash('sha256')
  .update(readFileSync(new URL('./public/favicon.svg', import.meta.url)))
  .digest('hex')
  .slice(0, 8)

export default defineConfig({
  site: 'https://www.pagvoid.com',
  integrations: [
    starlight({
      favicon: `/favicon.svg?v=${faviconVersion}`,
      plugins: [starlightThemeBlack({ navLinks: [] })],
      customCss: ['./src/layout.css', './src/page-flow.css'],
      sidebar: [
        {
          label: 'How Browsers Work',
          items: [
            { label: 'Overview', link: '/' },
            { slug: 'navigation' },
            { slug: 'rendering' },
            { slug: 'interaction' },
          ],
        },
      ],
      title: 'Pagvoid',
    }),
  ],
})
