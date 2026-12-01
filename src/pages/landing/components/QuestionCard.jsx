import { useState } from 'react';

// A single multiple-choice question with a detailed rationale.
// Used in the "Try a question" section and in the question pop-up.
export default function QuestionCard({ question, counter, footer }) {
  const [picked, setPicked] = useState(null);
  const isRight = picked === question.correct;
  const correctOption = question.options.find((o) => o.letter === question.correct);

  function optionClass(letter) {
    if (!picked) return 'try-option';
    if (letter === question.correct) return 'try-option correct';
    if (letter === picked) return 'try-option wrong';
    return 'try-option faded';
  }

  return (
    <div className="try-card">
      <div className="try-card-head"><span>{question.tag}</span><span>{counter}</span></div>
      <h3>{question.stem}</h3>
      <div className="try-options">
        {question.options.map((o) => (
          <button key={o.letter} className={optionClass(o.letter)} onClick={() => setPicked(o.letter)} disabled={!!picked}>
            <span className="try-letter">{o.letter}</span>
            <span>{o.text}</span>
          </button>
        ))}
      </div>

      {picked && (
        <div className="try-answer">
          <div className={isRight ? 'verdict right' : 'verdict wrong'}>
            {isRight ? 'Correct! You think like a nurse.' : `Not quite. The answer is ${question.correct}.`}
          </div>
          <p className="rationale-lead"><b>Why {question.correct} is right:</b> {correctOption.why}</p>

          <div className="rationale-list">
            {question.options.filter((o) => o.letter !== question.correct).map((o) => (
              <p key={o.letter}><span className="rationale-x">{o.letter}</span>{o.why}</p>
            ))}
          </div>

          {question.nextSteps && (
            <div className="rationale-box">
              <b>What the nurse does next</b>
              <ul>{question.nextSteps.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          )}

          {question.strategy && (
            <p className="rationale-strategy">
              <b>Test-taking strategy:</b> {question.strategy}
              {question.judgmentStep && <span className="judgment-tag">{question.judgmentStep}</span>}
            </p>
          )}

          {footer}
        </div>
      )}
    </div>
  );
}
