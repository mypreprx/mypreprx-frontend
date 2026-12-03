import { useEffect, useRef, useState } from 'react';
import { RESOURCES, ALL_RESOURCES_ID } from '../data/resources.js';
import { LINKS } from '../config.js';

const SAVED_EMAIL_KEY = 'preprx-resource-email';

function readSavedEmail() {
  try { return localStorage.getItem(SAVED_EMAIL_KEY) || ''; } catch { return ''; }
}
function saveEmail(email) {
  try { localStorage.setItem(SAVED_EMAIL_KEY, email); } catch { /* storage blocked: ignore */ }
}

// Email-capture pop-up shown when a visitor clicks Download on a free resource.
export default function ResourcePopup({ resourceId, onClose }) {
  const isAll = resourceId === ALL_RESOURCES_ID;
  const resource = RESOURCES.find((r) => r.id === resourceId);
  const [email, setEmail] = useState(readSavedEmail);
  const [name, setName] = useState('');
  const [website, setWebsite] = useState(''); // hidden honeypot field for bots
  const [status, setStatus] = useState('form'); // form | sending | sent | error
  const [error, setError] = useState('');
  const emailRef = useRef(null);

  useEffect(() => {
    emailRef.current?.focus();
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const ids = isAll ? [ALL_RESOURCES_ID] : [resourceId];
  const sentList = isAll ? RESOURCES : [resource];

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/resource-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim(),
          resourceIds: ids,
          marketingOptIn: false,
          website,
          source: 'free-resources-section',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      saveEmail(email.trim());
      setStatus('sent');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
      setStatus('form');
    }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="popup popup-resource" role="dialog" aria-modal="true" aria-label="Get your free cheat sheet" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close light" aria-label="Close" onClick={onClose}>✕</button>

        <div className="rp-art">
          <div className="rp-glow" aria-hidden="true" />
          {isAll ? (
            <div className="rp-stack">
              {RESOURCES.slice(0, 3).map((r, i) => (
                <img key={r.id} src={r.cover} alt="" className={'rp-sheet s' + i} />
              ))}
            </div>
          ) : (
            <img src={resource.cover} alt={`${resource.title} cheat sheet preview`} className="rp-sheet single" />
          )}
          <span className="rp-badge">FREE</span>
        </div>

        <div className="rp-body">
          {status !== 'sent' ? (
            <form onSubmit={submit} noValidate>
              <span className="kicker deep-teal">{isAll ? 'All 6 cheat sheets' : resource.category}</span>
              <h3>{isAll ? 'Get every PrepRx cheat sheet, free' : `Get the ${resource.title} cheat sheet`}</h3>
              <p className="rp-lead">Enter your email and we'll send {isAll ? 'them' : 'it'} straight to your inbox.</p>

              <label className="field">
                <span>Email address</span>
                <input ref={emailRef} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />
              </label>
              <label className="field">
                <span>First name <em>(optional)</em></span>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your first name" autoComplete="given-name" maxLength={80} />
              </label>

              {/* Honeypot: hidden from people, bots fill it in */}
              <input className="hp" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} aria-hidden="true" />

              {error && <p className="form-error" role="alert">{error}</p>}

              <button type="submit" className="btn btn-hot btn-full btn-lg" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : isAll ? 'Email me the cheat sheets' : 'Email me the cheat sheet'}
              </button>
              <p className="rp-legal">
                We'll use your email to send {isAll ? 'these resources' : 'this resource'}. See our <a href={LINKS.privacy}>Privacy Policy</a>.
              </p>
            </form>
          ) : (
            <div className="rp-sent">
              <div className="rp-sent-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
              </div>
              <h3>Check your inbox!</h3>
              <p>
                We sent {sentList.length > 1 ? `${sentList.length} cheat sheets` : 'your cheat sheet'} to <b>{email.trim()}</b>.
                It can take a minute. If you don't see it, check your spam or promotions folder.
              </p>
              <ul className="rp-sent-list">
                {sentList.map((r) => <li key={r.id}>{r.title}</li>)}
              </ul>
              <div className="rp-upsell">
                <b>Want 3,000+ NCLEX-style questions too?</b>
                <a href={LINKS.signup} className="btn btn-hot btn-sm">Start your free trial</a>
              </div>
              <button className="later" onClick={onClose}>Back to the site</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
