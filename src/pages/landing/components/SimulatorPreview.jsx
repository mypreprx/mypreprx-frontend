import { LINKS } from '../config.js';

// Sample data for the dashboard preview. It is illustrative only, not real student results.
const STATS = [
  { label: 'Tests attempted', value: '12', note: '+3 this week', icon: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></> },
  { label: 'Questions attempted', value: '845', note: 'of 3,000+', icon: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01" /></> },
  { label: 'Time spent', value: '26h 40m', note: 'avg 52 min/day', icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></> },
  { label: 'Average score', value: '71%', note: '+9% since week 1', icon: <path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-6" /> },
];

const WEEK = [
  ['Mon', 45], ['Tue', 70], ['Wed', 30], ['Thu', 85], ['Fri', 60], ['Sat', 95], ['Sun', 50],
];

const CATEGORIES = [
  ['Management of Care', 78],
  ['Safety & Infection Control', 82],
  ['Pharmacological Therapies', 64],
  ['Physiological Adaptation', 58],
  ['Psychosocial Integrity', 74],
];

const TESTS = [
  ['Simulator · Full exam', '75 Q', '72%'],
  ['Custom · Pharmacology', '25 Q', '64%'],
  ['Case study · Sepsis', '6 Q', '83%'],
];

export default function SimulatorPreview() {
  return (
    <section id="simulator" className="sim-section">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker teal">NCLEX simulator preview</span>
          <h2 className="h2">See your progress, <span className="teal">not just your score</span></h2>
          <p className="section-sub">Every test you take feeds your personal dashboard, so you know exactly what to study next.</p>
        </div>

        <div className="dash">
          <div className="dash-top">
            <div className="dash-title">
              <span className="dash-dot" />
              <b>My Progress</b>
              <span className="dash-sample">Sample dashboard</span>
            </div>
            <div className="dash-range"><span className="on">This month</span><span>All time</span></div>
          </div>

          <div className="dash-stats">
            {STATS.map((s) => (
              <div className="dash-stat" key={s.label}>
                <div className="dash-icon"><svg viewBox="0 0 24 24">{s.icon}</svg></div>
                <div>
                  <span className="dash-label">{s.label}</span>
                  <div className="dash-value">{s.value}</div>
                  <span className="dash-note">{s.note}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="dash-grid">
            <div className="dash-card">
              <div className="dash-card-head"><b>Study time this week</b><span>minutes</span></div>
              <div className="bars">
                {WEEK.map(([day, mins]) => (
                  <div className="bar-col" key={day}>
                    <div className="bar" style={{ height: mins + '%' }} title={mins + ' min'} />
                    <span>{day}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="dash-card">
              <div className="dash-card-head"><b>Progress by client needs category</b><span>% correct</span></div>
              <div className="cat-list">
                {CATEGORIES.map(([name, pct]) => (
                  <div className="cat" key={name}>
                    <div className="cat-row"><span>{name}</span><b>{pct}%</b></div>
                    <div className="cat-track"><div className={pct < 65 ? 'cat-fill low' : 'cat-fill'} style={{ width: pct + '%' }} /></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="dash-card">
              <div className="dash-card-head"><b>Overall progress</b></div>
              <div className="ring-wrap">
                <div className="ring" style={{ '--p': 28 }}><div><b>28%</b><span>of question bank</span></div></div>
              </div>
              <div className="dash-focus">
                <b>Focus next:</b> Physiological Adaptation
              </div>
            </div>

            <div className="dash-card">
              <div className="dash-card-head"><b>Recent tests</b></div>
              <div className="test-list">
                {TESTS.map(([name, count, score]) => (
                  <div className="test-row" key={name}>
                    <span>{name}</span><span className="muted">{count}</span><b>{score}</b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="center-btn"><a href={LINKS.signup} className="btn btn-teal">Try the simulator free</a></div>
      </div>
    </section>
  );
}
