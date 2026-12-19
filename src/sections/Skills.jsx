import { skills } from '../data.js'

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Skills</p>
          <h2 className="title">Technical toolkit</h2>
        </div>
        <div className="skillgrid">
          {skills.map((g) => (
            <div className="skillbox reveal" key={g.title}>
              <h3>{g.title}</h3>
              <div className="tiles">
                {g.items.map((i) => <span className={`tile ${g.cls}`} key={i}>{i}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
