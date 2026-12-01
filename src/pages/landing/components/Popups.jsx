import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../config.js';

// When each popup appears:
//   trial  -> 6 seconds after the page loads
//   mindrx -> when the visitor has scrolled 55% of the page
//   exit   -> when the mouse leaves through the top of the window (desktop exit intent)
// Each popup shows at most once per visit, and only one shows at a time.
const TRIAL_DELAY_MS = 6000;
const MINDRX_SCROLL = 0.55;

function alreadySeen(name) {
  try { return sessionStorage.getItem('preprx-popup-' + name) === '1'; } catch { return false; }
}
function markSeen(name) {
  try { sessionStorage.setItem('preprx-popup-' + name, '1'); } catch { /* storage blocked: ignore */ }
}

// blocked = true while the visitor has the question pop-up open, so automatic popups wait.
export default function Popups({ blocked = false }) {
  const [active, setActive] = useState(null);
  const blockedRef = useRef(blocked);
  blockedRef.current = blocked;

  function show(name) {
    if (blockedRef.current || alreadySeen(name)) return;
    setActive((current) => {
      if (current) return current; // never stack popups
      markSeen(name);
      return name;
    });
  }

  function close() {
    setActive(null);
  }

  useEffect(() => {
    const timer = setTimeout(() => show('trial'), TRIAL_DELAY_MS);

    function onScroll() {
      const scrolled = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      if (scrolled > MINDRX_SCROLL) show('mindrx');
    }
    function onMouseOut(e) {
      if (!e.relatedTarget && e.clientY <= 0) show('exit');
    }
    function onKey(e) {
      if (e.key === 'Escape') close();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseout', onMouseOut);
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseout', onMouseOut);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  if (blocked) return null;
  if (active === 'trial') return <TrialPopup onClose={close} />;
  if (active === 'exit') return <SlideInPopup onClose={close} />;
  if (active === 'mindrx') return <MindRxPopup onClose={close} />;
  return null;
}

function TrialPopup({ onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="popup popup-trial" role="dialog" aria-modal="true" aria-label="Free trial" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close dark" aria-label="Close" onClick={onClose}>✕</button>
        <div className="ribbon">
          <span className="ribbon-main">START YOUR NCLEX PREP</span>
          <span className="ribbon-tag"><small>FREE<br />FOR</small><b>3 DAYS</b></span>
        </div>
        <div className="popup-kicker teal">BUILT BY A NURSE · MADE FOR FUTURE NURSES</div>
        <h2>Think like a nurse.<br /><span className="teal">Pass with confidence.</span></h2>
        <p className="popup-text">
          Get full access to <b>3,000+ NCLEX-style questions</b>, case studies, rationales, the test
          simulator and <b>Mind RX</b>. Then pick a plan from <b>$29.99/month</b>.
        </p>
        <div className="popup-checks">
          <span><i>✓</i>Clinical judgment</span>
          <span><i>✓</i>Prioritization</span>
          <span><i className="pink">✓</i>Test-anxiety support</span>
        </div>
        <a href={LINKS.signup} className="btn btn-hot btn-lg">Start my free trial</a>
        <div><button className="later" onClick={onClose}>Maybe later</button></div>
      </div>
    </div>
  );
}

function SlideInPopup({ onClose }) {
  return (
    <div className="overlay overlay-light" onClick={onClose}>
      <aside className="slidein" role="dialog" aria-modal="true" aria-label="Free trial offer" onClick={(e) => e.stopPropagation()}>
        <div className="slidein-glow-1" aria-hidden="true" />
        <div className="slidein-glow-2" aria-hidden="true" />
        <button className="popup-close pink" aria-label="Close" onClick={onClose}>✕</button>
        <div className="slidein-visual">
          <div className="slidein-circle" />
          <img src="/images/phone.jpg" alt="PrepRx app preview" />
          <div className="chip chip-1">3,000+ questions</div>
          <div className="chip chip-2">Test simulator</div>
          <div className="chip chip-3">Mind RX</div>
        </div>
        <div className="ribbon ribbon-slide">
          <span className="ribbon-main">WAIT! BEFORE YOU GO</span>
          <span className="ribbon-tag"><b>TRY FREE</b></span>
        </div>
        <div className="slidein-body">
          <div className="popup-kicker light-gold">3 DAYS · FULL ACCESS</div>
          <h3>Your NCLEX prep starts free</h3>
          <p>Questions, case studies, rationales, the test simulator and Mind RX. Built by an RN with 22 years of experience.</p>
          <a href={LINKS.signup} className="btn btn-hot btn-full btn-lg">Start my free trial</a>
          <small>Plans from $29.99/month after your trial.</small>
        </div>
      </aside>
    </div>
  );
}

function MindRxPopup({ onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="popup popup-mind" role="dialog" aria-modal="true" aria-label="Mind RX" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close light" aria-label="Close" onClick={onClose}>✕</button>
        <div className="popup-mind-art">
          <div className="orb small"><div><span className="script">Breathe</span></div></div>
          <div className="aff aff-a">I am prepared.</div>
          <div className="aff aff-b">I've got this.</div>
        </div>
        <div className="popup-mind-body">
          <div className="popup-kicker pink">MIND RX · STUDENT WELLNESS</div>
          <h3>Feeling anxious about the NCLEX?</h3>
          <p>You're not alone. Mind RX is built into PrepRx to help you pause, breathe and walk into the exam with confidence.</p>
          <div className="popup-list">
            <span><i>✓</i>Guided breathing and meditation</span>
            <span><i>✓</i>Daily affirmations and journaling</span>
            <span><i>✓</i>Included in every plan</span>
          </div>
          <a href={LINKS.signup} className="btn btn-hot">Try Mind RX free for 3 days</a>
          <small>General wellness support, not a mental-health treatment service.</small>
        </div>
      </div>
    </div>
  );
}
