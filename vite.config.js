import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Lets `npm run dev` serve the same /api/contact backend that Vercel runs online.
function contactApi(env) {
  const attach = (server) => {
    Object.assign(process.env, env)
    server.middlewares.use('/api/contact', async (req, res) => {
      const send = (code, obj) => {
        res.statusCode = code
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(obj))
      }
      try {
        const chunks = []
        for await (const c of req) chunks.push(c)
        const raw = Buffer.concat(chunks).toString('utf8')
        try { req.body = raw ? JSON.parse(raw) : {} } catch { req.body = {} }
        res.status = (code) => { res.statusCode = code; return res }
        res.json = (obj) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)) }
        const mod = server.ssrLoadModule
          ? await server.ssrLoadModule('/api/contact.js')
          : await import('./api/contact.js')
        await mod.default(req, res)
      } catch (e) {
        console.error(e)
        send(500, { ok: false, error: 'Server error.' })
      }
    })
  }
  return {
    name: 'contact-api',
    configureServer: attach,
    configurePreviewServer: attach,
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return { plugins: [react(), contactApi(env)] }
})
