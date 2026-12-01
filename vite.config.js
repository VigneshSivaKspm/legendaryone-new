import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'

/** Serves `/api/*.js` serverless handlers during `vite` dev without needing a second server. */
function localApiPlugin() {
  return {
    name: 'local-api-routes',
    configureServer(server) {
      dotenv.config({ override: true })
      server.middlewares.use('/api', async (req, res, next) => {
        const route = (req.url || '').split('?')[0].replace(/^\/+|\/+$/g, '')
        if (!/^[a-z0-9-]+$/i.test(route)) return next()

        const handlerPath = path.resolve(process.cwd(), 'api', `${route}.js`)
        if (!fs.existsSync(handlerPath)) return next()

        if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
          try {
            const chunks = []
            for await (const chunk of req) chunks.push(chunk)
            const raw = Buffer.concat(chunks).toString('utf8')
            req.body = raw ? JSON.parse(raw) : {}
          } catch {
            res.statusCode = 400
            res.setHeader('Content-Type', 'application/json')
            return res.end(JSON.stringify({ error: 'Invalid JSON body' }))
          }
        }

        res.status = (code) => {
          res.statusCode = code
          return res
        }
        res.json = (data) => {
          if (!res.headersSent) res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(data))
          return res
        }

        try {
          const mod = await server.ssrLoadModule(`/api/${route}.js`)
          await mod.default(req, res)
        } catch (err) {
          console.error(`[Vite API /api/${route}]:`, err)
          if (!res.writableEnded) {
            res.status(500).json({ error: err.message || 'Internal server error' })
          }
        }
      })
    }
  }
}

export default defineConfig({
  plugins: [react(), localApiPlugin()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})
