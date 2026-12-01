const TOPICS = [
  'Prioritization', 'Clinical Judgment', 'SATA Questions', 'Case Studies',
  'Pharmacology', 'Lab Values', 'Delegation', 'Infection Control', 'Mind RX',
];

export default function Marquee() {
  // The list is repeated twice so the scroll animation loops without a gap.
  const items = [...TOPICS, ...TOPICS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((topic, i) => <span key={i}>{topic}</span>)}
      </div>
    </div>
  );
}
