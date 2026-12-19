import { interests, bring } from '../data.js'

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">About</p>
          <h2 className="title">Building AI and NLP systems that can be measured and explained</h2>
        </div>
        <div className="about reveal">
          <div>
            <p>
              I recently completed my BSCS at Allama Iqbal Open University, with coursework in Artificial
              Intelligence, Natural Language Processing, Deep Learning and Database Systems. My final year
              research trains a single RoBERTa model to detect fine-grained emotion and sarcasm together.
            </p>
            <p>
              Alongside my degree I completed internships in AI/ML and backend development, where I built
              preprocessing and tokenization pipelines, fine-tuned transformer models, and supported
              evaluation and error analysis.
            </p>
            <p>
              I care about the full path from data to a working system: clean data, a fair evaluation, an
              honest error analysis, and an API or app that people can actually use.
            </p>
          </div>
          <div className="interests" aria-label="Interests">
            {interests.map((i) => <span className="pill" key={i}>{i}</span>)}
          </div>
        </div>

        <div className="bring">
          {bring.map((b) => (
            <article className="card tilt reveal" key={b.title}>
              <h3>{b.title}</h3>
              <p className="body">{b.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
