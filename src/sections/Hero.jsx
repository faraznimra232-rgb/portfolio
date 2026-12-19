import { useEffect, useState } from 'react'
import { stats } from '../data.js'

export default function Hero() {
  const [showCv, setShowCv] = useState(true)

  // hide the Download CV button if resume.pdf is missing
  useEffect(() => {
    if (!window.fetch || !location.protocol.startsWith('http')) return
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((r) => {
        const ct = r.headers.get('content-type') || ''
        if (!r.ok || !ct.includes('pdf')) setShowCv(false)
      })
      .catch(() => setShowCv(false))
  }, [])

  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">AI · Machine Learning · NLP</p>
            <h1>Nimra Faraz</h1>
            <p className="role">AI, ML &amp; NLP Engineer</p>
            <p className="lead">
              I build and evaluate language and document-understanding systems, from OCR pipelines to
              multi-task transformer models, and ship them as working APIs and apps. BSCS graduate with
              research experience and three internships.
            </p>
            <div className="btns">
              <a className="btn primary" href="#research">View research</a>
              <a className="btn" href="#projects">Projects</a>
              {showCv && (
                <a className="btn" href="/resume.pdf" target="_blank" rel="noopener">Download CV</a>
              )}
            </div>
            <div className="open">
              <span className="dot" aria-hidden="true"></span>
              <span>Open to</span>
              <span className="p">AI / ML roles</span>
              <span className="p">NLP engineering</span>
              <span className="p">Master's programs</span>
            </div>
          </div>

          <div className="stage" aria-hidden="true">
            <div className="floor"></div>
            <div className="glow"></div>
            <div className="ring r1"></div>
            <div className="ring r2"></div>
            <div className="cube-wrap">
              <div className="cube">
                {['NLP', 'OCR', 'LLM', 'AI', 'ML', 'API'].map((t, i) => (
                  <div key={t} className={`face f${i + 1}`}>{t}</div>
                ))}
              </div>
            </div>
            <span className="chip3d c1">28 emotions</span>
            <span className="chip3d c2">Sarcasm detection</span>
            <span className="chip3d c3">Document AI</span>
            <div className="stage-cap">Multi-task RoBERTa · OCR · Explainable AI</div>
          </div>
        </div>

        <div className="stats">
          {stats.map((s) => (
            <div className="stat reveal" key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
