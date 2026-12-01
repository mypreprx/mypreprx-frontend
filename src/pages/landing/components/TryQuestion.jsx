import QuestionCard from './QuestionCard.jsx';
import { FREE_QUESTION } from '../data/questions.js';

export default function TryQuestion({ onNextQuestion }) {
  return (
    <section id="tryit" className="wrap section-bottom">
      <div className="try">
        <div className="try-glow" aria-hidden="true" />
        <div className="try-mark" aria-hidden="true">?</div>
        <div className="try-text">
          <span className="kicker light-gold">Try it now · No sign-up</span>
          <h2 className="h2">Can you answer this <span className="gold-light">NCLEX question?</span></h2>
          <p>Pick an answer and get a full rationale for every option, exactly how practice works inside PrepRx.</p>
          <div className="try-tags">
            <span>Prioritization</span>
            <span>Endocrine</span>
            <span>Safety first</span>
          </div>
        </div>

        <QuestionCard
          question={FREE_QUESTION}
          counter="Question 1 of 2"
          footer={
            <button className="btn btn-hot btn-sm" onClick={onNextQuestion}>Next question →</button>
          }
        />
      </div>
    </section>
  );
}
