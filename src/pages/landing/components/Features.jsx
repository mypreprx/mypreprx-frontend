import { LINKS } from '../config.js';

function Checklist({ items, gold }) {
  return (
    <ul className={gold ? 'checklist gold' : 'checklist'}>
      {items.map(([bold, rest]) => (
        <li key={bold}><span><b>{bold}</b> {rest}</span></li>
      ))}
    </ul>
  );
}

export default function Features() {
  return (
    <section id="features" className="wrap features">
      {/* 01 Question bank */}
      <div className="feature">
        <div className="feature-text">
          <div className="bignum left">01</div>
          <span className="kicker teal">Question bank</span>
          <h2 className="h2">Practice with questions built <span className="teal">like the real NCLEX</span></h2>
          <Checklist items={[
            ['3,000+ NCLEX-style questions', 'across every client needs category'],
            ['Multiple choice, SATA and case studies,', "the formats you'll see on exam day"],
            ['An exam-like interface', 'so test day feels familiar'],
          ]} />
          <a href={LINKS.signup} className="btn btn-teal">Start Practicing Free</a>
        </div>
        <div className="feature-visual">
          <div className="shape shape-teal" />
          <div className="frame tilt-right">
            <div className="frame-chrome"><i /><i /><i /></div>
            <div className="frame-bar"><span>Select all that apply</span><span>SATA · Pharmacology</span></div>
            <div className="frame-body">
              <div className="frame-q">A client is starting furosemide. Which findings should the nurse report? Select all that apply.</div>
              <div className="ui-opt big ok"><i />Potassium 3.1 mEq/L</div>
              <div className="ui-opt big ok"><i />Dizziness when standing</div>
              <div className="ui-opt big"><i />Increased urine output</div>
              <div className="ui-opt big ok"><i />Muscle cramps</div>
            </div>
          </div>
          <div className="sticker sticker-bl"><span className="sticker-icon">✓</span>Treat each option as true or false</div>
        </div>
      </div>

      {/* 02 Clinical judgment */}
      <div className="feature reverse">
        <div className="feature-text">
          <div className="bignum right">02</div>
          <span className="kicker gold">Clinical judgment</span>
          <h2 className="h2">Case studies that teach you to <span className="gold">think like a nurse</span></h2>
          <Checklist gold items={[
            ['Unfolding case studies', "with nurses' notes, vitals and labs"],
            ['Recognize cues, prioritize and act,', 'the way the NCLEX tests clinical judgment'],
            ['Detailed rationales', 'for every right and wrong answer'],
          ]} />
        </div>
        <div className="feature-visual">
          <div className="shape shape-gold" />
          <div className="frame tilt-left padded">
            <span className="answer-tag">CORRECT ANSWER: B</span>
            <h4 className="frame-title">Start contact precautions and a private room</h4>
            <div className="rrow ok"><b>B</b><span>Suspected C. diff spreads by contact. Isolate right away to protect other clients.</span></div>
            <div className="rrow"><b>A</b><span>Waiting for results delays isolation and puts others at risk.</span></div>
            <div className="rrow"><b>C</b><span>C. diff is not spread by droplets.</span></div>
            <div className="rrow"><b>D</b><span>A shared room exposes a post-op client.</span></div>
          </div>
          <div className="sticker sticker-tr dark">Safety first, every time</div>
        </div>
      </div>

      {/* 03 Test simulator */}
      <div className="feature">
        <div className="feature-text">
          <div className="bignum left">03</div>
          <span className="kicker teal">Test simulator</span>
          <h2 className="h2">Build exam-day stamina with the <span className="teal">NCLEX simulator</span></h2>
          <Checklist items={[
            ['Exam-like conditions', 'designed to mirror key parts of the NCLEX'],
            ['Custom quizzes', 'to target your weakest areas'],
            ['Study anywhere', 'in your browser, with iOS and Android apps planned'],
          ]} />
          <a href={LINKS.signup} className="btn btn-teal">Try the Simulator Free</a>
        </div>
        <div className="feature-visual">
          <div className="shape shape-mix" />
          <div className="frame tilt-right-sm padded">
            <div className="sim-head"><b>NCLEX Test Simulator</b><span className="sim-timer">01:42:10</span></div>
            <div className="sim-progress"><div /></div>
            <b className="sim-label">Build a custom quiz</b>
            <div className="sim-tags">
              <span className="on">Pharmacology</span>
              <span className="on">Prioritization</span>
              <span>Lab Values</span>
              <span>Pediatrics</span>
              <span>Mental Health</span>
            </div>
            <div className="sim-start"><span>25 questions · Tutor mode</span><b>Start quiz →</b></div>
          </div>
        </div>
      </div>
    </section>
  );
}
