import { useState } from 'react';
import { LINKS } from '../config.js';

const NAV = [
  { label: 'Features', href: '#features' },
  { label: 'Mind RX', href: '#mindrx' },
  { label: 'Free Resources', href: '#resources' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header id="top">
      <div className="promo-bar">Try PrepRx free for 3 days. Plans from $29.99/month.</div>

      <section className="hero">
        <div className="blob blob-teal" />
        <div className="blob blob-gold" />
        <div className="blob blob-magenta" />
        <div className="hero-watermark" aria-hidden="true">Rx</div>

        <nav className="wrap nav">
          <a href="#top" className="logo-pill" aria-label="PrepRx home">
            <img src="/images/logo.png" alt="PrepRx" />
          </a>
          <ul className={menuOpen ? 'nav-links open' : 'nav-links'}>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <a href={LINKS.login} className="nav-login">Log in</a>
            <a href={LINKS.signup} className="btn btn-teal btn-sm">Start Free Trial</a>
            <button className="menu-btn" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </nav>

        <div className="wrap hero-grid">
          <div>
            <span className="hero-chip">● NCLEX-RN PREP · BUILT BY A NURSE</span>
            <h1 className="hero-title">
              Think like a nurse.<br />
              Pass with <span className="underline-word">confidence.
                <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 14 C80 4 200 2 296 10" />
                </svg>
              </span>
            </h1>
            <div className="script hero-script">Your prescription for NCLEX success</div>
            <p className="hero-text">
              3,000+ NCLEX-style questions, clinical judgment case studies, rationales and a test
              simulator, plus Mind RX to calm test anxiety.
            </p>
            <div className="hero-buttons">
              <a href={LINKS.signup} className="btn btn-hot">Start Your Free Trial</a>
              <a href="#features" className="btn btn-ghost">See How It Works</a>
            </div>
          </div>

          <div className="devices">
            <div className="laptop">
              <div className="laptop-screen">
                <div className="laptop-inner">
                  <div className="ui-top"><span>PrepRx · NCLEX-RN Practice</span><span>Question 4 of 25</span></div>
                  <div className="ui-cols">
                    <div className="ui-notes">
                      <div className="ui-tabs"><span className="active">Notes</span><span>Vitals</span><span>Labs</span></div>
                      <div className="ui-row"><b>0800</b><span>4 watery stools in 24 hours. <mark>On antibiotics 3 days.</mark></span></div>
                      <div className="ui-row"><b>0815</b><span>Cramping, temp 38.1°C. C. diff test sent.</span></div>
                      <div className="ui-row"><b>0830</b><span>Semi-private room. <mark>Roommate is post-op.</mark></span></div>
                    </div>
                    <div className="ui-question">
                      <div className="ui-q">Which action should the nurse take first?</div>
                      <div className="ui-opt"><i />Wait for the test result</div>
                      <div className="ui-opt ok"><i />Contact precautions, private room</div>
                      <div className="ui-opt"><i />Use droplet precautions</div>
                      <div className="ui-opt"><i />Keep room assignment</div>
                    </div>
                  </div>
                  <div className="ui-bottom"><span>Rationale</span><span>Next →</span></div>
                </div>
              </div>
              <div className="laptop-base" />
            </div>

            <div className="phone"><img src="/images/phone.jpg" alt="PrepRx app preview" /></div>

            <div className="spin-badge">
              <svg className="spin" viewBox="0 0 132 132" aria-hidden="true">
                <defs><path id="circ" d="M66,66 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" /></defs>
                <circle cx="66" cy="66" r="64" fill="#E99A00" />
                <text><textPath href="#circ">3-DAY FREE TRIAL • START TODAY • </textPath></text>
              </svg>
              <div className="spin-center">Rx</div>
            </div>

            <div className="mind-float">
              <div className="mind-float-label">MIND RX · TODAY</div>
              <div className="mind-float-text">Breathe in for 4. Out for 4. You've got this.</div>
            </div>
          </div>
        </div>

        <svg className="hero-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,60 C240,120 480,0 720,40 C960,80 1200,10 1440,50 L1440,120 L0,120 Z" />
        </svg>
      </section>
    </header>
  );
}
