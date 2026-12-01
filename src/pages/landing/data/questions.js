// Free sample questions. Clinical content must be reviewed by Michelle Garcia Lawson, RN before launch.

// Question shown in the "Can you answer this NCLEX question?" section.
export const FREE_QUESTION = {
  tag: 'PRIORITY MONDAY',
  stem: 'The nurse receives report on four clients. Which client should the nurse see first?',
  correct: 'C',
  options: [
    {
      letter: 'A',
      text: 'Client with COPD, SpO₂ 90% on room air',
      why: 'An SpO₂ of 88–92% is a common target for clients with COPD who retain carbon dioxide. This client is at their expected baseline and is stable.',
    },
    {
      letter: 'B',
      text: 'Post-op client rating pain 7 out of 10',
      why: 'Pain needs prompt treatment, but it is an expected finding after surgery and not life-threatening. Physical threats to airway and breathing come before pain.',
    },
    {
      letter: 'C',
      text: '1 day after thyroidectomy, reports tingling around the lips',
      why: 'Tingling around the mouth is an early sign of hypocalcemia. The parathyroid glands can be injured or removed during thyroid surgery. Low calcium can progress quickly to tetany, laryngospasm and airway obstruction, so this client is unstable.',
    },
    {
      letter: 'D',
      text: 'Client with diabetes, glucose 180 mg/dL before lunch',
      why: 'This is above the usual pre-meal target, but it is not an emergency. The nurse can give the scheduled insulin after seeing the unstable client.',
    },
  ],
  nextSteps: [
    'Assess for Chvostek’s sign (facial twitch when the cheek is tapped) and Trousseau’s sign (hand spasm with a BP cuff inflated).',
    'Monitor the airway for stridor or a change in voice.',
    'Keep IV calcium gluconate available and notify the provider.',
  ],
  strategy:
    'Use ABCs and "unexpected vs expected." Three findings are expected for each client’s condition. Only C is new, unexpected, and can threaten the airway.',
  judgmentStep: 'Prioritize hypotheses',
};

// Question shown in the interactive pop-up. After this one, "Next question" goes to the login page.
export const POPUP_QUESTION = {
  tag: 'PHARMACOLOGY · MENTAL HEALTH',
  stem: 'A client who takes lithium reports vomiting and diarrhea for the past 2 days. Which action should the nurse take first?',
  correct: 'B',
  options: [
    {
      letter: 'A',
      text: 'Encourage fluids and give the next dose as scheduled',
      why: 'Giving the next dose could push a rising lithium level into the toxic range.',
    },
    {
      letter: 'B',
      text: 'Hold the next dose and notify the provider to check a lithium level',
      why: 'Vomiting and diarrhea cause fluid and sodium loss, which makes the kidneys hold on to lithium. They are also early signs of lithium toxicity. Holding the dose and getting a serum level protects the client.',
    },
    {
      letter: 'C',
      text: 'Give an antiemetic and reassess in 4 hours',
      why: 'This treats the symptom but ignores the possible cause, which is toxicity.',
    },
    {
      letter: 'D',
      text: 'Teach the client to reduce salt in the diet',
      why: 'Low sodium increases lithium retention and raises the risk of toxicity. Clients on lithium need a consistent salt and fluid intake.',
    },
  ],
};

// Full free clinical case study (Next Generation NCLEX style, six clinical judgment steps).
export const CASE_STUDY = {
  title: 'Pneumonia that turns into sepsis',
  client: '78-year-old client admitted yesterday with community-acquired pneumonia',
  chart: {
    notes: [
      ['0700', 'Received report. Client was alert and oriented x4 overnight. Productive cough with yellow sputum. On IV fluids at 75 mL/hr.'],
      ['1000', 'Client is restless and asks "What hospital is this?" Skin warm and flushed. Reports feeling "very weak." Daughter says "This isn’t like Mom."'],
      ['1015', 'Crackles in the right lower lobe. Urine in the collection bag is dark amber, 40 mL since 0800.'],
    ],
    vitals: [
      ['', '0700', '1000'],
      ['Temp', '37.9°C (100.2°F)', '38.9°C (102°F)'],
      ['Heart rate', '96/min', '118/min'],
      ['Resp. rate', '20/min', '26/min'],
      ['Blood pressure', '124/76 mm Hg', '88/52 mm Hg'],
      ['SpO₂', '94% on 2 L', '89% on 2 L'],
    ],
    labs: [
      ['WBC', '16,500/mm³', '5,000–10,000'],
      ['Lactate', '3.2 mmol/L', '0.5–2.0'],
      ['Creatinine', '1.6 mg/dL', '0.6–1.2'],
      ['Glucose', '132 mg/dL', '70–110'],
      ['Sodium', '138 mEq/L', '135–145'],
    ],
  },
  steps: [
    {
      step: 'Recognize cues',
      type: 'sata',
      prompt: 'Which findings at 1000 require immediate follow-up? Select all that apply.',
      options: [
        { id: 'a', text: 'Blood pressure 88/52 mm Hg', correct: true },
        { id: 'b', text: 'New confusion', correct: true },
        { id: 'c', text: 'SpO₂ 89% on 2 L', correct: true },
        { id: 'd', text: 'Lactate 3.2 mmol/L', correct: true },
        { id: 'e', text: 'Productive cough with yellow sputum', correct: false },
        { id: 'f', text: 'Urine output 40 mL in 2 hours', correct: true },
        { id: 'g', text: 'Sodium 138 mEq/L', correct: false },
      ],
      rationale:
        'Hypotension, new confusion, low oxygen saturation, high lactate and low urine output (under 0.5 mL/kg/hr) all show poor tissue perfusion. They are new changes from 0700. A productive cough is expected with pneumonia, and the sodium is normal.',
    },
    {
      step: 'Analyze cues',
      type: 'single',
      prompt: 'These findings are most consistent with which condition?',
      options: [
        { id: 'a', text: 'Heart failure exacerbation', correct: false },
        { id: 'b', text: 'Sepsis with signs of septic shock', correct: true },
        { id: 'c', text: 'Pulmonary embolism', correct: false },
        { id: 'd', text: 'Dehydration from fever only', correct: false },
      ],
      rationale:
        'A known infection plus fever, tachycardia, tachypnea, hypotension, new confusion and a lactate above 2 mmol/L points to sepsis with poor perfusion. Heart failure would show fluid overload, and a pulmonary embolism usually starts suddenly with chest pain. Fever alone does not explain the high lactate and organ changes.',
    },
    {
      step: 'Prioritize hypotheses',
      type: 'single',
      prompt: 'Which problem is the nurse’s highest priority right now?',
      options: [
        { id: 'a', text: 'Impaired gas exchange and poor tissue perfusion', correct: true },
        { id: 'b', text: 'Risk for falls related to confusion', correct: false },
        { id: 'c', text: 'Elevated temperature', correct: false },
        { id: 'd', text: 'Family anxiety', correct: false },
      ],
      rationale:
        'Low oxygen and low blood pressure threaten every organ, so breathing and circulation come first. Falls, fever and family needs all matter, but they come after the life-threatening problems.',
    },
    {
      step: 'Generate solutions',
      type: 'sata',
      prompt: 'Which orders should the nurse anticipate? Select all that apply.',
      options: [
        { id: 'a', text: 'Blood cultures x2', correct: true },
        { id: 'b', text: 'Broad-spectrum IV antibiotics', correct: true },
        { id: 'c', text: 'IV crystalloid fluid bolus', correct: true },
        { id: 'd', text: 'Repeat lactate level', correct: true },
        { id: 'e', text: 'Restrict fluids to 1 L per day', correct: false },
        { id: 'f', text: 'Give acetaminophen and recheck vitals in 4 hours', correct: false },
      ],
      rationale:
        'Sepsis care includes cultures, early antibiotics, fluids for hypotension and a repeat lactate to track perfusion. Restricting fluids would worsen the low blood pressure. Treating only the fever and waiting 4 hours delays urgent care.',
    },
    {
      step: 'Take action',
      type: 'single',
      prompt: 'Which action should the nurse take first?',
      options: [
        { id: 'a', text: 'Draw blood cultures', correct: false },
        { id: 'b', text: 'Increase oxygen and raise the head of the bed', correct: true },
        { id: 'c', text: 'Start the IV antibiotic', correct: false },
        { id: 'd', text: 'Call the daughter with an update', correct: false },
      ],
      rationale:
        'Breathing comes first: the SpO₂ is 89%, so the nurse improves oxygenation right away, then calls the rapid response team or provider. Blood cultures are drawn before the first antibiotic dose so the antibiotic does not affect the results.',
    },
    {
      step: 'Evaluate outcomes',
      type: 'sata',
      prompt: 'Three hours later, which findings show the client is improving? Select all that apply.',
      options: [
        { id: 'a', text: 'Mean arterial pressure 70 mm Hg', correct: true },
        { id: 'b', text: 'Urine output 45 mL/hr', correct: true },
        { id: 'c', text: 'Lactate down to 1.8 mmol/L', correct: true },
        { id: 'd', text: 'Heart rate 124/min', correct: false },
        { id: 'e', text: 'Alert and oriented x4', correct: true },
        { id: 'f', text: 'SpO₂ 88% on 4 L', correct: false },
      ],
      rationale:
        'A MAP of 65 mm Hg or higher, urine output of at least 0.5 mL/kg/hr, a falling lactate and a return to normal mental status all show better perfusion. A rising heart rate and worse oxygen saturation on more oxygen show the client is getting worse.',
    },
  ],
};
