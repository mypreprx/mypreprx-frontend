import { useState } from 'react';
import { LINKS } from '../config.js';

const FAQS = [
  {
    q: 'What is PrepRx?',
    a: 'An NCLEX-RN prep platform built by a registered nurse, with 3,000+ practice questions, rationales, case studies, custom quizzes, a test simulator and Mind RX wellness support.',
  },
  {
    q: 'How does the free trial work?',
    a: 'Every plan starts with a 3-day free trial so you can explore the full platform before choosing a plan.',
  },
  {
    q: 'Can I use PrepRx on my phone?',
    a: 'PrepRx works in your web browser. Apple iOS and Android apps are planned.',
  },
  {
    q: 'Is Mind RX a therapy service?',
    a: 'No. Mind RX offers general wellness support such as breathing, affirmations and journaling. It does not replace professional care.',
  },
  {
    q: 'Do you work with nursing schools?',
    a: 'Yes. Institutional licensing with a Faculty Dashboard is available. Email jasonlawson@mypreprx.com to book a demo, or view our press kit (EPK) for program details.',
    actions: [
      { label: 'View our EPK', href: LINKS.epk },
      { label: 'Book a demo', href: LINKS.demo },
    ],
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="wrap faq">
      <div>
        <h2 className="h2 big">Questions?<br /><span className="script script-gold">We've got answers.</span></h2>
        <p className="faq-sub">Can't find what you're looking for? Send us a message and our team will get back to you.</p>
        <a href={LINKS.email} className="btn btn-teal">Send us a message</a>
      </div>
      <div>
        {FAQS.map((item, i) => (
          <div className={open === i ? 'faq-item open' : 'faq-item'} key={item.q}>
            <button className="faq-q" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              <span>{item.q}</span>
              <span className="faq-plus">+</span>
            </button>
            {open === i && <p className="faq-a">{item.a}</p>}
            {item.actions && (
              <div className="faq-actions">
                <a href={item.actions[0].href} className="btn btn-hot btn-sm" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6M9 14h6M9 17h4" /></svg>
                  {item.actions[0].label}
                </a>
                <a href={item.actions[1].href} className="btn btn-soft btn-sm">{item.actions[1].label}</a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
