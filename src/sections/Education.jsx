import { degreeTags } from '../data.js'

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Education</p>
          <h2 className="title">Academic background</h2>
        </div>
        <div className="edu">
          <article className="card tilt reveal">
            <h3>Bachelor of Science in Computer Science</h3>
            <p className="when">Allama Iqbal Open University, Islamabad · Sep 2022 – Sep 2026</p>
            <div className="cgpa">3.47 <small>/ 4.0 CGPA</small></div>
            <div className="tags" style={{ marginTop: 18 }}>
              {degreeTags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
          </article>
          <article className="card tilt reveal">
            <h3>Final year research</h3>
            <p className="when">Supervisor: Dr. Arshad Awaan · Session 2022–2026</p>
            <ul>
              <li>Multi-task emotion and sarcasm detection with a shared RoBERTa encoder.</li>
              <li>Manuscript in preparation, summarized in the Research section.</li>
            </ul>
            <div className="links"><a href="#research">Read summary →</a></div>
          </article>
        </div>
      </div>
    </section>
  )
}
