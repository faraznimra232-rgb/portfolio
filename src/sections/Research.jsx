import { paper } from '../data.js'

function Bars({ rows }) {
  return (
    <div className="bars">
      {rows.map((r) => (
        <div className={`bar-row${r.me ? ' me' : ''}`} key={r.name}>
          <span className="nm">{r.name}</span>
          <div className="bar"><i style={{ '--w': `${r.w}%` }}></i></div>
          <span className="val">{r.val}</span>
        </div>
      ))}
    </div>
  )
}

export default function Research() {
  return (
    <section id="research">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Research</p>
          <h2 className="title">Final year research project</h2>
          <p>Work in progress. The manuscript has not been published or peer reviewed yet.</p>
        </div>

        <article className="paper reveal">
          <span className="status"><i></i>Manuscript in preparation · unpublished</span>
          <h3>{paper.title}</h3>
          <p className="authors">{paper.authors}</p>
          <p className="affil">{paper.affiliation}</p>
          <div className="tags" style={{ margin: 0 }}>
            {paper.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>

          <div className="paper-grid">
            <div>
              <h4>Summary</h4>
              <p className="abs">{paper.summary}</p>
              <h4>Contributions</h4>
              <ul>
                {paper.contributions.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <div>
              <h4>Model architecture</h4>
              <div
                className="arch"
                role="img"
                aria-label="Architecture: text goes through a tokenizer into a shared RoBERTa encoder, which feeds an emotion head and a sarcasm head"
              >
                <div className="blk light">Social media post</div>
                <span className="arrow">↓</span>
                <div className="blk light">RoBERTa tokenizer<small>cleaned text · 128 tokens</small></div>
                <span className="arrow">↓</span>
                <div className="blk">Shared RoBERTa-base encoder<small>12 layers · [CLS] representation</small></div>
                <span className="arrow">↓</span>
                <div className="heads">
                  <div className="blk teal">Emotion head<small>28 sigmoid outputs</small></div>
                  <div className="blk amber">Sarcasm head<small>1 sigmoid output</small></div>
                </div>
              </div>
            </div>
          </div>

          <div className="results">
            <div className="panel">
              <p className="chart-title">Test-set results</p>
              <table>
                <thead>
                  <tr><th>Task</th><th>Acc.</th><th>Micro F1</th><th>Macro F1</th><th>Wtd F1</th></tr>
                </thead>
                <tbody>
                  {paper.results.map((r) => (
                    <tr key={r.task}>
                      <td>{r.task}</td><td>{r.acc}</td><td>{r.micro}</td><td>{r.macro}</td><td><b>{r.weighted}</b></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ marginTop: 14, fontSize: '.88rem', color: 'var(--muted)' }}>{paper.hardware}</p>
            </div>
            <div className="panel reveal">
              <p className="chart-title">Emotion weighted F1 vs baselines</p>
              <Bars rows={paper.emotionBars} />
              <p className="chart-title">Sarcasm F1 vs baselines</p>
              <Bars rows={paper.sarcasmBars} />
            </div>
          </div>

          <div className="note"><b>Limitations, stated plainly:</b> {paper.limitations}</div>

          <div className="links" style={{ marginTop: 20 }}>
            <a href="mailto:faraznimra699@gmail.com?subject=Request%20for%20manuscript%20-%20Emotion%20and%20Sarcasm%20Detection">
              Request the manuscript →
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
