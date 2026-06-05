import { defineConfig } from 'vite'
import type { Plugin, PreviewServer, ViteDevServer } from 'vite'
import type { IncomingMessage, ServerResponse } from 'node:http'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

type MiddlewareNext = () => void

function shouldFallbackToIndex(req: IncomingMessage) {
  const accept = req.headers.accept
  const acceptsHtml = typeof accept === 'string' && accept.includes('text/html')
  const isAssetRequest = req.url?.includes('.') || req.url?.startsWith('/@')

  return Boolean(req.url && acceptsHtml && !isAssetRequest)
}

function spaFallback(): Plugin {
  return {
    name: 'spa-fallback',
    configureServer(server: ViteDevServer) {
      server.middlewares.use((
        req: IncomingMessage,
        _res: ServerResponse,
        next: MiddlewareNext,
      ) => {
        if (shouldFallbackToIndex(req)) {
          req.url = '/'
        }
        next()
      })
    },
    configurePreviewServer(server: PreviewServer) {
      server.middlewares.use((
        req: IncomingMessage,
        _res: ServerResponse,
        next: MiddlewareNext,
      ) => {
        if (shouldFallbackToIndex(req)) {
          req.url = '/'
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [spaFallback(), react(), tailwindcss()],
})
