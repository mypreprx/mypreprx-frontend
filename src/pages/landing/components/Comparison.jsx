import { LINKS } from '../config.js';

const ALONE = [
  'Scattered notes, videos and random question sets',
  'Memorizing facts without learning the why',
  'No idea how the real exam will feel',
  'Guessing on SATA and prioritization',
  'Test anxiety handled on your own',
];

const WITH_PREPRX = [
  '3,000+ questions organized by client needs category',
  'Rationales that teach you to think like a nurse',
  'A test simulator that mirrors key parts of the exam',
  'Strategy for SATA, case studies and prioritization',
  'Mind RX built in for calm and confidence',
];

export default function Comparison() {
  return (
    <section className="wrap section-top">
      <div className="section-head">
        <span className="kicker teal">Why switch</span>
        <h2 className="h2">Studying alone vs. <span className="teal">studying with PrepRx</span></h2>
      </div>
      <div className="compare">
        <div className="compare-col alone">
          <div className="compare-head"><span className="compare-icon">✕</span><h3>Studying alone</h3></div>
          <div className="compare-list">
            {ALONE.map((item) => <div key={item}><span className="mark-x">✕</span>{item}</div>)}
          </div>
        </div>
        <div className="compare-col with">
          <div className="compare-glow" aria-hidden="true" />
          <div className="compare-head"><span className="compare-icon">✓</span><h3>Studying with PrepRx</h3></div>
          <div className="compare-list">
            {WITH_PREPRX.map((item) => <div key={item}><span className="mark-check">✓</span>{item}</div>)}
          </div>
          <a href={LINKS.signup} className="btn btn-hot compare-btn">Switch to PrepRx free</a>
        </div>
      </div>
    </section>
  );
}
