import { navItems } from '../data.js'

export default function Nav() {
  return (
    <nav aria-label="Main">
      <div className="wrap">
        <a href="#top" className="brand">
          <span className="mono" aria-hidden="true">NF</span>Nimra Faraz
        </a>
        <ul>
          {navItems.map(([id, label]) => (
            <li key={id}><a href={`#${id}`}>{label}</a></li>
          ))}
        </ul>
        <a className="nav-cta" href="#contact">Get in touch</a>
      </div>
    </nav>
  )
}
