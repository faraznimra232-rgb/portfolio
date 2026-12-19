import { links } from '../data.js'
import ContactForm from './ContactForm.jsx'

export default function Contact() {
  return (
    <section id="contact" style={{ borderTop: 'none', paddingTop: 30 }}>
      <div className="wrap">
        <div className="contact reveal">
          <h2>Let's talk</h2>
          <p>
            I'm open to AI/ML and NLP engineering roles and Master's opportunities. Send me a message below,
            and I'm happy to share transcripts, references or code from any project.
          </p>
          <ContactForm />
          <p className="or">Or reach me directly</p>
          <div className="btns">
            <a className="btn primary" href={`mailto:${links.email}`}>{links.email}</a>
            <a className="btn" href={links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a className="btn" href={links.github} target="_blank" rel="noopener">GitHub</a>
            <a className="btn" href={links.githubProjects} target="_blank" rel="noopener">GitHub (projects)</a>
          </div>
        </div>
      </div>
    </section>
  )
}
