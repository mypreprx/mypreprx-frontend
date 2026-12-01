export default function Founder() {
  return (
    <section className="wrap founder">
      <div className="polaroid-wrap">
        <div className="polaroid">
          <img src="/images/founder.jpg" alt="Michelle Garcia Lawson, RN" />
          <div className="script polaroid-name">Michelle, RN</div>
        </div>
        <div className="tape" />
      </div>
      <div className="letter">
        <div className="letter-quote" aria-hidden="true">"</div>
        <span className="kicker dark-gold">A message from our founder</span>
        <p className="letter-lead">
          After 22 years as a psychiatric nurse, I understand how important emotional well-being is
          to a person's ability to face challenges.
        </p>
        <p className="letter-body">
          With PrepRx, I wanted to create more than an NCLEX preparation platform. I wanted to build
          something that supports aspiring nurses academically while reminding them to believe in
          themselves, care for their well-being, and never lose sight of why they chose nursing.
        </p>
        <div className="signature">
          <div className="script signature-name">Michelle</div>
          <div className="signature-title">Michelle Garcia Lawson, RN<br />Founder, PrepRx</div>
        </div>
      </div>
    </section>
  );
}
