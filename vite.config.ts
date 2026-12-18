import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import svgr from 'vite-plugin-svgr'
import seo from './build/seo.ts'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig(({ mode }) => {
  const siteUrl = loadEnv(mode, rootDir).VITE_SITE_URL?.replace(/\/$/, '') ?? ''

  return {
    // A site in a subfolder, such as GitHub Pages, needs that folder in front of every file and route.
    base: siteUrl ? `${new URL(siteUrl).pathname.replace(/\/$/, '')}/` : '/',
    resolve: {
      alias: [
        { find: /^src\//, replacement: `${path.resolve(rootDir, 'src')}/` }
      ]
    },
    plugins: [
      react(),
      svgr(),
      tailwindcss(),
      seo(siteUrl)
    ],
    server: {
      port: 3000,
      open: true
    },
    build: {
      sourcemap: !['production', 'github'].includes(mode),
      chunkSizeWarningLimit: 1000,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'vendor-react', test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/, priority: 30 },
              { name: 'vendor-antd', test: /[\\/]node_modules[\\/](antd|@ant-design|rc-[^\\/]+|@rc-component)[\\/]/, priority: 20 },
              {
                name: 'vendor',
                test: /[\\/]node_modules[\\/](?!(jspdf|html2canvas-pro|html2canvas|canvg|dompurify|fflate|fast-png|iobuffer|pako|core-js|raf|regenerator-runtime|rgbcolor|stackblur-canvas|svg-pathdata|css-line-break|text-segmentation|performance-now)[\\/])/,
                priority: 10
              }
            ]
          }
        }
      }
    }
  }
})
