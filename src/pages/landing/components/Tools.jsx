const TOOLS = [
  {
    title: '3,000+ Questions',
    text: 'NCLEX-style practice across every client needs category.',
    color: 'bg-teal',
    icon: <><path d="M4 5h16v14H4z" /><path d="M8 9h8M8 13h5" /></>,
  },
  {
    title: 'Clinical Case Studies',
    text: 'Build the clinical judgment the NCLEX tests.',
    color: 'bg-gold',
    icon: <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />,
  },
  {
    title: 'Detailed Rationales',
    text: 'Understand why every answer is right or wrong.',
    color: 'bg-navy',
    icon: <path d="M4 6h16M4 12h11M4 18h7" />,
  },
  {
    title: 'Test Simulator',
    text: 'Practice under exam-like conditions.',
    color: 'bg-teal-gold',
    icon: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  },
  {
    title: 'Mind RX',
    text: 'Breathing, affirmations and journaling for test anxiety.',
    color: 'bg-gold-magenta',
    icon: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  },
  {
    title: 'For Nursing Schools',
    text: 'Institutional licensing with a Faculty Dashboard.',
    color: 'bg-aqua',
    icon: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2.5 9 2.5 12 0v-5" /></>,
  },
];

export default function Tools() {
  return (
    <section className="tools-section">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker teal">Everything included</span>
          <h2 className="h2">All the tools to <span className="script script-gold">prepare with purpose</span></h2>
        </div>
        <div className="tools">
          {TOOLS.map((tool) => (
            <div className="tool" key={tool.title}>
              <div className={'tool-icon ' + tool.color}>
                <svg viewBox="0 0 24 24">{tool.icon}</svg>
              </div>
              <h4>{tool.title}</h4>
              <p>{tool.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
