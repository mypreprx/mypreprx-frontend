import { useEffect } from 'react';
import QuestionCard from './QuestionCard.jsx';
import { POPUP_QUESTION } from '../data/questions.js';
import { LINKS } from '../config.js';

// Interactive question pop-up. After answering, "Next question" sends the visitor to the login page.
export default function QuestionPopup({ onClose }) {
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div className="popup popup-question" role="dialog" aria-modal="true" aria-label="Free NCLEX question" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close light" aria-label="Close" onClick={onClose}>✕</button>
        <div className="popup-question-head">
          <span className="kicker light-gold">Free NCLEX question</span>
          <h3>One more? Let's see how you think.</h3>
        </div>
        <div className="popup-question-body">
          <QuestionCard
            question={POPUP_QUESTION}
            counter="Question 2 of 2"
            footer={
              <div className="unlock">
                <div>
                  <b>Want more questions like this?</b>
                  <span>Log in or start your free trial to unlock 3,000+ NCLEX-style questions with rationales.</span>
                </div>
                <a href={LINKS.login} className="btn btn-hot btn-sm">Next question → Log in</a>
              </div>
            }
          />
        </div>
      </div>
    </div>
  );
}
