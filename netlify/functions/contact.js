// Netlify version of the contact-form backend.
// It reuses the same logic as api/contact.js (used on Vercel and in `npm run dev`).
import handler from '../../api/contact.js'

export default async (request) => {
  const headers = { 'Content-Type': 'application/json' }
  let status = 200
  let payload

  const reqHeaders = Object.fromEntries(request.headers)
  if (!reqHeaders['x-forwarded-for'] && reqHeaders['x-nf-client-connection-ip']) {
    reqHeaders['x-forwarded-for'] = reqHeaders['x-nf-client-connection-ip']
  }

  const req = {
    method: request.method,
    headers: reqHeaders,
    body: request.method === 'POST' ? await request.text() : '',
    socket: {},
  }
  const res = {
    setHeader: (k, v) => { headers[k] = v },
    status: (code) => { status = code; return res },
    json: (obj) => { payload = obj; return res },
  }

  await handler(req, res)
  return new Response(JSON.stringify(payload ?? { ok: false, error: 'Server error.' }), { status, headers })
}

// the website calls /api/contact, this makes Netlify serve the function there
export const config = { path: '/api/contact' }
