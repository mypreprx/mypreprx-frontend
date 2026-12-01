import { LINKS } from '../config.js';

export default function MindRx() {
  return (
    <section id="mindrx" className="wrap section-bottom">
      <div className="mind-panel">
        <div className="mind-ring" aria-hidden="true" />
        <div className="mind-text">
          <span className="kicker light-pink">Mind RX · Student wellness</span>
          <h2 className="h2 big">Calm the nerves.<br />Build the confidence.</h2>
          <p className="mind-lead">
            Test anxiety is real. Mind RX is built into PrepRx to help you pause, refocus and walk
            into the exam ready.
          </p>
          <div className="pills">
            <span>Guided breathing</span>
            <span>Meditation</span>
            <span>Affirmations</span>
            <span>Journaling</span>
          </div>
          <p className="disclaimer">General wellness support, not a mental-health treatment service.</p>
          <a href={LINKS.signup} className="btn btn-white magenta">Try Mind RX Free</a>
        </div>
        <div className="mind-visual">
          <div className="orb"><div><span className="script">Breathe</span></div></div>
          <div className="aff aff-1">I am prepared.</div>
          <div className="aff aff-2">I think like a nurse.</div>
          <div className="aff aff-3">I've got this.</div>
        </div>
      </div>
    </section>
  );
}
