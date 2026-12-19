// Node.js backend for the contact form (runs as a Vercel serverless function,
// and inside `npm run dev` through the Vite plugin in vite.config.js).
import nodemailer from 'nodemailer'

// Every message is delivered to all of these addresses.
const DEFAULT_TO = ['faraznimra699@gmail.com', 'faraznimra232@gmail.com']

const hits = new Map() // simple per-IP rate limit (best effort on serverless)
const WINDOW_MS = 60 * 60 * 1000
const MAX_PER_WINDOW = 5

const clean = (s) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim()
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)

function tooMany(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  list.push(now)
  hits.set(ip, list)
  return list.length > MAX_PER_WINDOW
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed.' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try { body = JSON.parse(body) } catch { body = {} }
  }
  body = body || {}

  // Honeypot: real visitors never fill this hidden field, bots usually do.
  if (body.website) return res.status(200).json({ ok: true })

  const name = clean(body.name).slice(0, 100)
  const email = clean(body.email).slice(0, 200)
  const message = String(body.message ?? '').trim()

  if (name.length < 2) return res.status(400).json({ ok: false, error: 'Please enter your name.' })
  if (!isEmail(email)) return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' })
  if (message.length < 10) return res.status(400).json({ ok: false, error: 'Your message is too short (at least 10 characters).' })
  if (message.length > 3000) return res.status(400).json({ ok: false, error: 'Your message is too long (maximum 3000 characters).' })

  const ip = clean((req.headers['x-forwarded-for'] || '').split(',')[0]) || req.socket?.remoteAddress || 'unknown'
  if (tooMany(ip)) {
    return res.status(429).json({ ok: false, error: 'Too many messages. Please try again later.' })
  }

  const to = (process.env.CONTACT_TO || DEFAULT_TO.join(','))
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  const dryRun = process.env.MAIL_DRY_RUN === '1'
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!dryRun && (!user || !pass)) {
    console.error('Contact form: SMTP_USER and SMTP_PASS are not set.')
    return res.status(503).json({ ok: false, error: 'The contact form is not set up yet. Please email me directly.' })
  }

  const transporter = dryRun
    ? nodemailer.createTransport({ jsonTransport: true })
    : nodemailer.createTransport({ service: 'gmail', auth: { user, pass } })

  const safeName = name.replace(/["<>]/g, '')
  try {
    await transporter.sendMail({
      from: `"Portfolio contact form" <${user || 'portfolio@localhost'}>`,
      to,
      replyTo: `"${safeName}" <${email}>`,
      subject: `Portfolio message from ${safeName}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html:
        `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}</p>` +
        `<p style="white-space:pre-wrap">${esc(message)}</p>`,
    })
  } catch (err) {
    console.error('Contact form: sending failed:', err && err.message)
    return res.status(502).json({ ok: false, error: 'Sorry, the message could not be sent. Please email me directly.' })
  }

  return res.status(200).json(dryRun ? { ok: true, dryRun: true, to } : { ok: true })
}
