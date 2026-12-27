import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// The Cloudflare Vite plugin emits `.assetsignore` into the client build for
// Wrangler. Sites rejects hidden files in the public asset directory, so drop
// that metadata file from the bundle before it is written.
function stripSitesIgnoreFile(): Plugin {
  return {
    name: 'strip-sites-ignore-file',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      delete bundle['.assetsignore']
    },
  }
}

const isGitHubPages = process.env.GITHUB_PAGES === '1'

export default defineConfig({
  base: isGitHubPages ? './' : '/',
  plugins: isGitHubPages
    ? [react(), tailwindcss(), stripSitesIgnoreFile()]
    : [react(), tailwindcss(), cloudflare(), stripSitesIgnoreFile()],
  server: { port: 5173, strictPort: false },
})