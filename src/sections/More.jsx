import { leadership, achievements } from '../data.js'

export default function More() {
  return (
    <section id="more">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Beyond coursework</p>
          <h2 className="title">Leadership, achievements and languages</h2>
        </div>
        <div className="cards">
          <article className="card tilt reveal">
            <h3>Leadership</h3>
            <ul style={{ marginTop: 8 }}>
              {leadership.map((l) => (
                <li key={l.b}><b>{l.b}</b>{l.text}</li>
              ))}
            </ul>
          </article>
          <article className="card tilt reveal">
            <h3>Achievements and languages</h3>
            <ul style={{ marginTop: 8 }}>
              {achievements.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
