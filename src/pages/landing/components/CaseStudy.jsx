import { useState } from 'react';
import { CASE_STUDY } from '../data/questions.js';
import { LINKS } from '../config.js';

const TABS = [
  { id: 'notes', label: "Nurses' notes" },
  { id: 'vitals', label: 'Vital signs' },
  { id: 'labs', label: 'Lab results' },
];

function Chart() {
  const [tab, setTab] = useState('notes');
  const { notes, vitals, labs } = CASE_STUDY.chart;

  return (
    <div className="chart">
      <div className="chart-tabs">
        {TABS.map((t) => (
          <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </div>
      <div className="chart-body">
        {tab === 'notes' && notes.map(([time, text]) => (
          <div className="chart-note" key={time}><b>{time}</b><span>{text}</span></div>
        ))}
        {tab === 'vitals' && (
          <table className="chart-table">
            <thead><tr>{vitals[0].map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>
              {vitals.slice(1).map((row) => (
                <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td><td className="flag">{row[2]}</td></tr>
              ))}
            </tbody>
          </table>
        )}
        {tab === 'labs' && (
          <table className="chart-table">
            <thead><tr><th>Test</th><th>Result</th><th>Normal range</th></tr></thead>
            <tbody>
              {labs.map((row) => (
                <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td><td className="muted">{row[2]}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default function CaseStudy() {
  const steps = CASE_STUDY.steps;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { stepIndex: [optionIds] }
  const [checked, setChecked] = useState({}); // { stepIndex: true }

  const step = steps[index];
  const selected = answers[index] || [];
  const isChecked = !!checked[index];
  const done = index === steps.length;

  function toggle(id) {
    if (isChecked) return;
    const next = step.type === 'single'
      ? [id]
      : selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
    setAnswers({ ...answers, [index]: next });
  }

  function stepScore(i) {
    const s = steps[i];
    const picked = answers[i] || [];
    const right = s.options.filter((o) => o.correct).map((o) => o.id);
    return right.length === picked.length && right.every((id) => picked.includes(id));
  }

  function optionClass(o) {
    const on = selected.includes(o.id);
    if (!isChecked) return on ? 'cs-option on' : 'cs-option';
    if (o.correct) return on ? 'cs-option correct' : 'cs-option missed';
    if (on) return 'cs-option wrong';
    return 'cs-option faded';
  }

  const fullyCorrect = steps.filter((_, i) => stepScore(i)).length;
  const letterOf = (id) => String(id || '').toUpperCase();
  const correctOptions = step?.options.filter((o) => o.correct) || [];
  const incorrectOptions = step?.options.filter((o) => !o.correct) || [];
  const correctLetters = correctOptions.map((o) => letterOf(o.id)).join(', ');
  const isStepRight = !done && isChecked ? stepScore(index) : false;

  return (
    <section id="case-study" className="case-section">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker dark-gold">Free clinical case study</span>
          <h2 className="h2">Work through a <span className="gold">full NGN-style case</span></h2>
          <p className="section-sub">Six questions, one for each step of clinical judgment, with answers and detailed rationales.</p>
        </div>

        <div className="case">
          <aside className="case-chart">
            <div className="case-client">
              <span className="case-badge">Case study</span>
              <h3>{CASE_STUDY.title}</h3>
              <p>{CASE_STUDY.client}</p>
            </div>
            <Chart />
          </aside>

          <div className="case-q">
            <div className="case-progress">
              {steps.map((s, i) => (
                <span key={s.step} className={i < index || done ? 'done' : i === index ? 'current' : ''} title={s.step} />
              ))}
            </div>

            {!done ? (
              <>
                <div className="case-step">
                  <span>Question {index + 1} of {steps.length}</span>
                  <span className="judgment-tag">{step.step}</span>
                </div>
                <h4>{step.prompt}</h4>
                <div className="cs-options">
                  {step.options.map((o) => (
                    <button key={o.id} className={optionClass(o)} onClick={() => toggle(o.id)}>
                      <span className={step.type === 'single' ? 'cs-box round' : 'cs-box'} />
                      <span>{o.text}</span>
                      {isChecked && o.correct && !selected.includes(o.id) && <span className="cs-missed-tag">Missed</span>}
                    </button>
                  ))}
                </div>

                {isChecked && (
                  <div className="try-answer">
                    <div className={isStepRight ? 'verdict right' : 'verdict wrong'}>
                      {isStepRight
                        ? 'Correct! You think like a nurse.'
                        : step.type === 'single'
                          ? `Not quite. The answer is ${correctLetters}.`
                          : 'Not quite. Correct answers are in green, and any you missed are labelled.'}
                    </div>

                    {step.type === 'single' ? (
                      <p className="rationale-lead">
                        <b>Why {correctLetters} is right:</b> {correctOptions[0]?.why}
                      </p>
                    ) : (
                      <>
                        <p className="rationale-lead"><b>Why these answers are right:</b></p>
                        <div className="rationale-list">
                          {correctOptions.map((o) => (
                            <p key={o.id}>
                              <span className="rationale-x">{letterOf(o.id)}</span>
                              {o.why}
                            </p>
                          ))}
                        </div>
                      </>
                    )}

                    <div className="rationale-list">
                      {incorrectOptions.map((o) => (
                        <p key={o.id}>
                          <span className="rationale-x">{letterOf(o.id)}</span>
                          {o.why}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                <div className="case-actions">
                  {index > 0 && <button className="btn btn-soft btn-sm" onClick={() => setIndex(index - 1)}>← Back</button>}
                  {!isChecked ? (
                    <button className="btn btn-teal btn-sm" disabled={selected.length === 0} onClick={() => setChecked({ ...checked, [index]: true })}>
                      Check answer
                    </button>
                  ) : (
                    <button className="btn btn-teal btn-sm" onClick={() => setIndex(index + 1)}>
                      {index === steps.length - 1 ? 'See results' : 'Next question →'}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="case-done">
                <div className="case-score">{fullyCorrect}/{steps.length}</div>
                <h4>Case complete!</h4>
                <p>
                  You answered {fullyCorrect} of {steps.length} questions fully correct. PrepRx has more unfolding case
                  studies like this, with rationales for every answer.
                </p>
                <div className="case-actions">
                  <button className="btn btn-soft btn-sm" onClick={() => { setIndex(0); setAnswers({}); setChecked({}); }}>Try again</button>
                  <a href={LINKS.signup} className="btn btn-hot btn-sm">Unlock more case studies free</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
