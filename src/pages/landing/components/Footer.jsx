import { LINKS } from '../config.js';

const COLUMNS = [
  {
    title: 'Students',
    links: [
      ['Question bank', '#features'],
      ['Case studies', '#features'],
      ['Test simulator', '#features'],
      ['Mind RX', '#mindrx'],
      ['Try a question', '#tryit'],
    ],
  },
  {
    title: 'Nursing schools',
    links: [
      ['Institutional licensing', LINKS.email],
      ['Faculty Dashboard', LINKS.email],
      ['Book a demo', LINKS.demo],
    ],
  },
  {
    title: 'Get started',
    links: [
      ['Start free trial', LINKS.signup],
      ['Log in', LINKS.login],
      ['Pricing', '#pricing'],
      ['FAQ', '#faq'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <svg className="footer-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,0 L1440,0 L1440,30 C1200,80 960,10 720,40 C480,70 240,0 0,40 Z" />
      </svg>
      <div className="footer-glow-left" aria-hidden="true" />
      <div className="footer-glow-right" aria-hidden="true" />

      <div className="wrap footer-inner">
        <div className="footer-cta">
          <div className="footer-cta-ring" aria-hidden="true" />
          <div>
            <div className="script footer-cta-script">You're not just studying.</div>
            <h3>You're preparing with purpose.</h3>
          </div>
          <div className="footer-cta-action">
            <a href={LINKS.signup} className="btn btn-white magenta">Start your 3-day free trial</a>
            <span>Plans from $29.99/month after your trial.</span>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <a href="#top" className="logo-pill" aria-label="PrepRx home">
              <img src="/images/logo.png" alt="PrepRx" />
            </a>
            <p className="footer-tagline">Your prescription for NCLEX success</p>
            <p className="footer-desc">NCLEX-RN prep built by a nurse, with clinical judgment practice and Mind RX wellness support.</p>
            <div className="founder-chip">
              <img src="/images/founder-face.jpg" alt="" />
              <span>Created by Michelle Garcia Lawson, RN</span>
            </div>
            <div className="socials">
              <a href={LINKS.instagram} aria-label="PrepRx on Instagram" className="social">
                <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" className="fill" /></svg>
              </a>
              <a href={LINKS.facebook} aria-label="PrepRx on Facebook" className="social">
                <svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z" /></svg>
              </a>
              <a href={LINKS.email} aria-label="Email PrepRx" className="social">
                <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h5>{col.title}</h5>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}><a href={href} className="footer-link">{label}</a></li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h5>Contact</h5>
            <ul>
              <li><a href={LINKS.email} className="footer-link">jasonlawson@mypreprx.com</a></li>
              <li><a href={LINKS.phone} className="footer-link">(203) 441-1249</a></li>
              <li>Connecticut, USA</li>
            </ul>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">PrepRx</div>

        <div className="footer-legal">
          <span>© 2026 PrepRx · SurroundHoldings LLC, doing business as PrepRX</span>
          <div className="footer-legal-links">
            <a href={LINKS.privacy} className="footer-link">Privacy Policy</a>
            <a href={LINKS.terms} className="footer-link">Terms of Use</a>
            <a href={LINKS.accessibility} className="footer-link">Accessibility</a>
          </div>
          <span className="trademark">
            NCLEX® and NCLEX-RN® are registered trademarks of NCSBN. PrepRx is not affiliated with or endorsed by NCSBN.
          </span>
        </div>
      </div>
    </footer>
  );
}
