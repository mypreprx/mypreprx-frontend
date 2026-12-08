import { RESOURCES } from '../../landing/data/resources.js';

const DEFAULT_CHEAT = {
  id: 'cheat-sheets',
  title: 'PrepRX Cheat Sheets',
  description: 'High-yield pharmacology and lab value shortcuts for quick NCLEX review.',
  file: '/resources/CHEAT_SHEETS.pdf',
  fileName: 'CHEAT_SHEETS.pdf',
  meta: 'STUDY LIBRARY · PDF · about 5 min',
  kind: 'cheat',
};

const CARE_MAPS = {
  id: 'care-maps',
  title: 'PrepRX Care Maps',
  description: 'Visual logic flows for common nursing diagnoses, red flags and interventions.',
  file: '/resources/CARE_MAPS_preprx.pdf',
  fileName: 'CARE_MAPS_preprx.pdf',
  meta: 'STUDY LIBRARY · Care maps · about 4 min',
  kind: 'guide',
};

const KEYWORD_MAP = [
  {
    test: /infection|safety|precaution|ppe|isolation|sterile/i,
    cheatId: 'infection-control',
    secondary: CARE_MAPS,
  },
  {
    test: /diabetes|glucose|insulin|endocrine/i,
    cheatId: 'diabetes',
    secondary: CARE_MAPS,
  },
  {
    test: /dvt|embolism|pe\b|thromb|clot|anticoag/i,
    cheatId: 'dvt-pe',
    secondary: CARE_MAPS,
  },
  {
    test: /pain|analges|opioid|nsaid|acetaminophen|morphine/i,
    cheatId: 'analgesics',
    secondary: DEFAULT_CHEAT,
  },
  {
    test: /priorit|triage|abc|delegation|management of care/i,
    cheatId: 'prioritization',
    secondary: CARE_MAPS,
  },
  {
    test: /therapeut|communication|mental health|psych|behavioral/i,
    cheatId: 'therapeutic-communication',
    secondary: CARE_MAPS,
  },
  {
    test: /electrolyte|fluid|potassium|hyperkal|hyponat|sodium|calcium|magnesium/i,
    cheatId: null, // use bundled cheat sheets
    secondary: CARE_MAPS,
  },
  {
    test: /med-?surg|adult health|cardiac|respirat|pneumonia|sepsis/i,
    cheatId: null,
    secondary: CARE_MAPS,
  },
  {
    test: /pharm|medication|drug/i,
    cheatId: 'analgesics',
    secondary: DEFAULT_CHEAT,
  },
];

function sheetFromId(id) {
  const r = RESOURCES.find((x) => x.id === id);
  if (!r) return null;
  return {
    id: r.id,
    title: `PrepRX ${r.title} Cheat Sheet`,
    description: r.description,
    file: r.file,
    fileName: r.filename || r.file.split('/').pop(),
    meta: `STUDY LIBRARY · PDF · ${r.pages} page${r.pages > 1 ? 's' : ''} · about ${Math.max(3, r.pages * 2)} min`,
    kind: 'cheat',
  };
}

/**
 * Pick a primary cheat sheet + secondary study-library resource for a weak topic.
 */
export function resolveRemediationResources(topicTitle = '') {
  const title = String(topicTitle || '');
  const match = KEYWORD_MAP.find((row) => row.test.test(title));

  const cheat = (match?.cheatId && sheetFromId(match.cheatId)) || DEFAULT_CHEAT;
  let secondary = match?.secondary || CARE_MAPS;

  // Avoid recommending the same document twice.
  if (secondary.file === cheat.file) {
    secondary = secondary.file === CARE_MAPS.file ? DEFAULT_CHEAT : CARE_MAPS;
  }
  if (secondary.file === cheat.file) {
    secondary = null;
  }

  return { cheat, secondary };
}

/**
 * Library card ids to recommend for one weak-area topic title.
 * Uses the same keyword mapping as remediation.
 */
export function resolveRecommendedLibraryIds(topicTitle = '') {
  const title = String(topicTitle || '');
  const match = KEYWORD_MAP.find((row) => row.test.test(title));
  const ids = new Set();

  if (match?.cheatId) {
    ids.add(match.cheatId);
  } else {
    ids.add('cheat-sheets-bundle');
  }

  const secondary = match?.secondary || CARE_MAPS;
  if (secondary?.id === 'care-maps') ids.add('care-maps');
  if (secondary?.id === 'cheat-sheets') ids.add('cheat-sheets-bundle');

  return [...ids];
}

/**
 * Deduped library card ids for a list of weak areas (mastery < 60).
 */
export function resolveRecommendedLibraryIdsFromWeakAreas(weakAreas = []) {
  const ids = new Set();
  for (const area of weakAreas) {
    const mastery = typeof area?.mastery === 'number' ? area.mastery : null;
    if (mastery != null && mastery >= 60) continue;
    const title = area?.topicTitle || area?.title || '';
    if (!title) continue;
    resolveRecommendedLibraryIds(title).forEach((id) => ids.add(id));
  }
  return [...ids];
}

/** Best-effort NGN behavioral topic for the weak area. */
export function resolveNgnTopic(topicTitle = '') {
  const title = String(topicTitle || '');
  if (/therapeut|communication|mental|psych|behavioral/i.test(title)) {
    return 'Therapeutic Communication';
  }
  if (/cultural|sensitivity/i.test(title)) {
    return 'Psych Med, Cultural Sensitivity';
  }
  if (/medication|pharm|psych med/i.test(title)) {
    return 'Psych Medication';
  }
  return 'Case Studies';
}

export function storageKey(userId, topicId) {
  return `preprx-remediation:${userId || 'anon'}:${topicId || 'topic'}`;
}
