import { useEffects } from './hooks.js'
import Nav from './sections/Nav.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Education from './sections/Education.jsx'
import Research from './sections/Research.jsx'
import Projects from './sections/Projects.jsx'
import Experience from './sections/Experience.jsx'
import Skills from './sections/Skills.jsx'
import More from './sections/More.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  useEffects()

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Research />
        <Projects />
        <Experience />
        <Skills />
        <More />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          © {new Date().getFullYear()} Nimra Faraz · Islamabad, Pakistan ·{' '}
          <a href="#top" style={{ color: 'var(--accent)', fontWeight: 500 }}>Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
