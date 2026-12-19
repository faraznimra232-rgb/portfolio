import { experience } from '../data.js'

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Experience</p>
          <h2 className="title">Internships and professional work</h2>
        </div>
        <div className="tl">
          {experience.map((e) => (
            <div className="tl-item reveal" key={e.role + e.org}>
              <div className="tl-when">{e.when[0]}<br />{e.when[1]}</div>
              <div>
                <h3>{e.role}</h3>
                <p className="tl-org">{e.org}</p>
                <ul>
                  {e.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
