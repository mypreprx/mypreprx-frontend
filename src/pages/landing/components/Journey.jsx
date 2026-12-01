import { LINKS } from '../config.js';

const STEPS = [
  { n: 1, title: 'Start free', text: 'Create your account and get 3 days of full access.' },
  { n: 2, title: 'Practice with purpose', text: 'Work through questions and case studies, and learn from every rationale.' },
  { n: 3, title: 'Test yourself', text: 'Build stamina in the simulator and target weak areas with custom quizzes.' },
  { n: 4, title: 'Walk in confident', text: 'Use Mind RX to stay calm, then show up ready to think like a nurse.' },
];

export default function Journey() {
  return (
    <section className="wrap section-bottom">
      <div className="section-head">
        <span className="kicker dark-gold">Your path to exam day</span>
        <h2 className="h2">From first question to <span className="script script-gold">"I passed!"</span></h2>
      </div>
      <div className="journey">
        <svg className="journey-line" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,30 C120,0 240,60 360,30 C480,0 600,60 720,30 C840,0 920,50 1000,30" />
        </svg>
        {STEPS.map((step) => (
          <div className="step" key={step.n}>
            <div className={'step-num step-' + step.n}>{step.n}</div>
            <h4>{step.title}</h4>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
      <div className="center-btn"><a href={LINKS.signup} className="btn btn-teal">Start step 1 today</a></div>
    </section>
  );
}
