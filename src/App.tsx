import { useState } from 'react'
import ParticleHand from './ParticleHand'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Artificial Hands home">
          <span className="brand-mark">A<span>·</span></span>
          <span className="brand-name">Artificial Hands</span>
        </a>
        <div className="topline" />
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <button onClick={() => scrollTo('approach')}>Approach</button>
          <button onClick={() => scrollTo('experience')}>Experience</button>
          <button onClick={() => scrollTo('about')}>About</button>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
          <span /><span />
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> INTERACT <i /> CONTROL <i /> EXPLORE</div>
          <h1><span>Artificial</span><strong>Hands</strong></h1>
          <p className="tagline">Your phone. Your hands.</p>
          <div className="short-rule" />
          <div className="hero-actions">
            <button className="primary-button" onClick={() => scrollTo('experience')}>Explore the idea <span>↗</span></button>
            <button className="play-button" onClick={() => scrollTo('approach')} aria-label="Explore how it works"><span>▶</span></button>
            <span className="demo-label">Discover the approach</span>
          </div>
        </div>
        <div className="art-stage" aria-hidden="true">
          <div className="art-kicker">A NEW WAY TO INTERACT</div>
          <ParticleHand />
          <span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /><span className="orbit-dot dot-three" />
          <span className="crosshair cross-one" /><span className="crosshair cross-two" />
        </div>
        <button className="scroll-cue" onClick={() => scrollTo('approach')}><span className="scroll-stem"><i /></span><span>Scroll to explore</span><span className="scroll-arrow">↓</span></button>
        <div className="hero-index"><b>01</b><span /> 03</div>
      </section>

      <section className="intro-section" id="approach">
        <div className="section-label">01 / THE APPROACH</div>
        <div className="intro-grid">
          <h2>Not another assistant.<br /><em>A new way to interact.</em></h2>
          <p>Artificial Hands is an idea built around a simple shift: instead of navigating every action yourself, you tell your phone what you need — and it helps you make it happen, with your permission always in control.</p>
        </div>
        <div className="principles">
          <div><span>01</span><strong>Speak naturally</strong><p>Use your own words, not rigid commands.</p></div>
          <div><span>02</span><strong>Stay in control</strong><p>Important actions remain yours to approve.</p></div>
          <div><span>03</span><strong>Make it personal</strong><p>An experience that can adapt to your habits.</p></div>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-label">02 / THE EXPERIENCE</div>
        <div className="experience-content"><p className="eyebrow">LESS TAPPING. MORE DOING.</p><h2>Your phone,<br /><em>within reach.</em></h2><p className="experience-copy">A more natural layer between you and the things you already do on your phone.</p><button className="text-link" onClick={() => scrollTo('about')}>Get to know the idea <span>↗</span></button></div>
        <div className="experience-orbit" aria-hidden="true"><div className="orbit-ring" /><div className="orbit-core">AH<span>·</span></div><i /><b /></div>
      </section>

      <footer id="about"><div className="footer-brand"><span className="brand-mark">A<span>·</span></span> Artificial Hands</div><p>Thoughtfully imagined. Built around you.</p><span className="footer-note">AN IDEA IN DEVELOPMENT</span><span className="copyright">© 2026 ARTIFICIAL HANDS</span></footer>
    </main>
  )
}
