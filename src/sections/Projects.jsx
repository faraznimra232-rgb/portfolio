import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Selected work</p>
          <h2 className="title">Projects</h2>
          <p>End-to-end systems covering data preparation, modeling, evaluation and an interface to use them.</p>
        </div>

        <div className="cards">
          {projects.map((p) => (
            <article className={`card${p.featured ? ' featured' : ''} tilt reveal`} key={p.title}>
              <span className="badge">{p.badge}</span>
              <h3>{p.title}</h3>
              <p className="sub">{p.sub}</p>
              {p.result && <span className="result">{p.result}</span>}
              <ul>
                {p.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <div className="tags">
                {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
              <div className="links">
                {p.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    {...(l.external ? { target: '_blank', rel: 'noopener' } : {})}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
