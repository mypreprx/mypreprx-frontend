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
        {
          id: 'a',
          text: 'Blood pressure 88/52 mm Hg',
          correct: true,
          why: 'This is new hypotension compared with 124/76 at 0700. A drop like this is a hallmark of septic shock and means organs are not being perfused.',
        },
        {
          id: 'b',
          text: 'New confusion',
          correct: true,
          why: 'The client was oriented x4 overnight and is now restless and disoriented. Acute mental-status change is a classic early sign of sepsis in older adults.',
        },
        {
          id: 'c',
          text: 'SpO₂ 89% on 2 L',
          correct: true,
          why: 'Saturation fell from 94% to 89% on the same oxygen. Worsening hypoxemia needs immediate airway and breathing support.',
        },
        {
          id: 'd',
          text: 'Lactate 3.2 mmol/L',
          correct: true,
          why: 'Lactate above 2 mmol/L shows tissue hypoperfusion. With infection, this supports sepsis and guides fluid resuscitation and repeat lactate checks.',
        },
        {
          id: 'e',
          text: 'Productive cough with yellow sputum',
          correct: false,
          why: 'A productive cough with yellow sputum is expected with community-acquired pneumonia and was already present at 0700. It is not a new emergency cue by itself.',
        },
        {
          id: 'f',
          text: 'Urine output 40 mL in 2 hours',
          correct: true,
          why: 'About 20 mL/hr is well below the 0.5 mL/kg/hr target. Oliguria with dark urine signals poor renal perfusion and organ dysfunction.',
        },
        {
          id: 'g',
          text: 'Sodium 138 mEq/L',
          correct: false,
          why: '138 mEq/L is within the normal 135–145 range. It does not need urgent follow-up compared with the perfusion changes.',
        },
      ],
    },
    {
      step: 'Analyze cues',
      type: 'single',
      prompt: 'These findings are most consistent with which condition?',
      options: [
        {
          id: 'a',
          text: 'Heart failure exacerbation',
          correct: false,
          why: 'Heart failure usually presents with fluid overload—crackles plus edema, weight gain or elevated BNP—not fever, rising lactate and acute hypotension from infection.',
        },
        {
          id: 'b',
          text: 'Sepsis with signs of septic shock',
          correct: true,
          why: 'A known pneumonia plus fever, tachycardia, tachypnea, hypotension, new confusion and lactate above 2 mmol/L meets sepsis with septic shock (infection-driven circulatory failure and hypoperfusion).',
        },
        {
          id: 'c',
          text: 'Pulmonary embolism',
          correct: false,
          why: 'PE more often starts suddenly with chest pain, dyspnea or hemoptysis. It does not explain the rising fever, high WBC pattern of infection, or this lactate rise after pneumonia.',
        },
        {
          id: 'd',
          text: 'Dehydration from fever only',
          correct: false,
          why: 'Fever can cause fluid loss, but fever alone does not account for acute confusion, SpO₂ drop, oliguria and lactate 3.2 with hypotension. Those point to septic hypoperfusion.',
        },
      ],
    },
    {
      step: 'Prioritize hypotheses',
      type: 'single',
      prompt: 'Which problem is the nurse’s highest priority right now?',
      options: [
        {
          id: 'a',
          text: 'Impaired gas exchange and poor tissue perfusion',
          correct: true,
          why: 'SpO₂ 89% and BP 88/52 threaten every organ. Airway, breathing and circulation come first in ABCs and are the life-threatening problems in septic shock.',
        },
        {
          id: 'b',
          text: 'Risk for falls related to confusion',
          correct: false,
          why: 'Falls matter for safety, but confusion here is a symptom of sepsis. Fixing perfusion and oxygenation comes before fall precautions alone.',
        },
        {
          id: 'c',
          text: 'Elevated temperature',
          correct: false,
          why: 'Fever needs treatment, but antipyretics do not restore blood pressure or oxygen delivery. Treat the shock physiology first.',
        },
        {
          id: 'd',
          text: 'Family anxiety',
          correct: false,
          why: 'Family support is important, but it is not the immediate physiologic priority when the client is hypoxic and hypotensive.',
        },
      ],
    },
    {
      step: 'Generate solutions',
      type: 'sata',
      prompt: 'Which orders should the nurse anticipate? Select all that apply.',
      options: [
        {
          id: 'a',
          text: 'Blood cultures x2',
          correct: true,
          why: 'Two sets of blood cultures help identify the organism. Draw them before the first antibiotic dose whenever possible so antibiotics do not sterilize the culture.',
        },
        {
          id: 'b',
          text: 'Broad-spectrum IV antibiotics',
          correct: true,
          why: 'Surviving Sepsis guidance calls for rapid IV antibiotics for sepsis and septic shock. Delay increases mortality.',
        },
        {
          id: 'c',
          text: 'IV crystalloid fluid bolus',
          correct: true,
          why: 'Hypotension and elevated lactate need volume resuscitation with crystalloid to restore perfusion while infection is treated.',
        },
        {
          id: 'd',
          text: 'Repeat lactate level',
          correct: true,
          why: 'A repeat lactate tracks whether perfusion is improving after fluids and other interventions.',
        },
        {
          id: 'e',
          text: 'Restrict fluids to 1 L per day',
          correct: false,
          why: 'Fluid restriction would worsen hypotension and organ hypoperfusion in septic shock. This client needs resuscitation, not restriction.',
        },
        {
          id: 'f',
          text: 'Give acetaminophen and recheck vitals in 4 hours',
          correct: false,
          why: 'Treating only fever and waiting hours delays cultures, antibiotics and fluids—the interventions that change sepsis outcomes.',
        },
      ],
    },
    {
      step: 'Take action',
      type: 'single',
      prompt: 'Which action should the nurse take first?',
      options: [
        {
          id: 'a',
          text: 'Draw blood cultures',
          correct: false,
          why: 'Cultures are urgent and should be drawn before antibiotics, but they are not first when SpO₂ is 89%. Stabilize breathing first, then obtain cultures quickly.',
        },
        {
          id: 'b',
          text: 'Increase oxygen and raise the head of the bed',
          correct: true,
          why: 'Breathing comes first. Raising the head of the bed and increasing oxygen improves gas exchange right away for an SpO₂ of 89%, then the nurse continues the sepsis bundle and calls for help.',
        },
        {
          id: 'c',
          text: 'Start the IV antibiotic',
          correct: false,
          why: 'Antibiotics are critical, but cultures should be drawn first when it will not delay care, and oxygenation still takes priority over medication administration in this moment.',
        },
        {
          id: 'd',
          text: 'Call the daughter with an update',
          correct: false,
          why: 'Family communication can wait until the client’s airway, breathing and circulation are addressed.',
        },
      ],
    },
    {
      step: 'Evaluate outcomes',
      type: 'sata',
      prompt: 'Three hours later, which findings show the client is improving? Select all that apply.',
      options: [
        {
          id: 'a',
          text: 'Mean arterial pressure 70 mm Hg',
          correct: true,
          why: 'A MAP of about 65 mm Hg or higher is the usual perfusion target in septic shock. 70 mm Hg shows blood pressure support is working.',
        },
        {
          id: 'b',
          text: 'Urine output 45 mL/hr',
          correct: true,
          why: 'Urine output near or above 0.5 mL/kg/hr shows kidneys are being perfused again after resuscitation.',
        },
        {
          id: 'c',
          text: 'Lactate down to 1.8 mmol/L',
          correct: true,
          why: 'A falling lactate toward the normal range means tissue perfusion is improving.',
        },
        {
          id: 'd',
          text: 'Heart rate 124/min',
          correct: false,
          why: 'Persistent tachycardia suggests ongoing stress, hypovolemia or inadequate resuscitation—not improvement.',
        },
        {
          id: 'e',
          text: 'Alert and oriented x4',
          correct: true,
          why: 'Return of baseline mental status shows better cerebral perfusion after treatment of sepsis.',
        },
        {
          id: 'f',
          text: 'SpO₂ 88% on 4 L',
          correct: false,
          why: 'Worse saturation on more oxygen means gas exchange is deteriorating, not improving.',
        },
      ],
    },
  ],
};
