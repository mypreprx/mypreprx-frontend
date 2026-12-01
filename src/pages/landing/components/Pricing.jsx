import { LINKS } from '../config.js';

export default function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker teal">Pricing</span>
          <h2 className="h2">Start free. Pick your plan.</h2>
          <p className="section-sub">Every plan starts with a 3-day free trial and includes everything.</p>
        </div>
        <div className="plans">
          <div className="plan">
            <div className="kicker deep-teal">Monthly</div>
            <div className="price">$29.99</div>
            <p className="price-note">per month</p>
            <a href={LINKS.signup} className="btn btn-soft btn-full">Start Free Trial</a>
          </div>
          <div className="plan popular">
            <div className="plan-glow" aria-hidden="true" />
            <span className="popular-tag">POPULAR</span>
            <div className="kicker light-gold">3 Months</div>
            <div className="price">$79.99</div>
            <p className="price-note">one payment for 3 months</p>
            <a href={LINKS.signup} className="btn btn-hot btn-full">Start Free Trial</a>
          </div>
          <div className="plan">
            <div className="kicker deep-teal">Annual</div>
            <div className="price">$259</div>
            <p className="price-note">per year</p>
            <a href={LINKS.signup} className="btn btn-soft btn-full">Start Free Trial</a>
          </div>
        </div>
        <p className="schools-note">
          Nursing program? <a href={LINKS.demo}>Book a demo for institutional licensing →</a>
        </p>
      </div>
    </section>
  );
}
