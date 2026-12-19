import { useState } from 'react'
import { links } from '../data.js'

export default function ContactForm() {
  const [state, setState] = useState({ status: 'idle', text: '' })

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setState({ status: 'sending', text: '' })
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const j = await r.json().catch(() => ({}))
      if (r.ok && j.ok) {
        form.reset()
        setState({ status: 'sent', text: 'Thank you! Your message was sent. I will reply soon.' })
      } else {
        setState({ status: 'error', text: j.error || `Could not send your message. Please email ${links.email}.` })
      }
    } catch {
      setState({ status: 'error', text: `Network problem. Please try again or email ${links.email}.` })
    }
  }

  const sending = state.status === 'sending'

  return (
    <form className="cform" onSubmit={onSubmit} noValidate={false}>
      <label>
        Your name
        <input name="name" type="text" required minLength={2} maxLength={100} autoComplete="name" placeholder="Your full name" />
      </label>
      <label>
        Your email
        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={10} maxLength={3000} placeholder="How can I help you?" />
      </label>
      {/* hidden spam trap, real visitors never see or fill this */}
      <div className="hp" aria-hidden="true">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button className="btn primary" type="submit" disabled={sending}>
        {sending ? 'Sending…' : 'Send message'}
      </button>
      <div className={`msg ${state.status}`} role="status" aria-live="polite">{state.text}</div>
    </form>
  )
}
