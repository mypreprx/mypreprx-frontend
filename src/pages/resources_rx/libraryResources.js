import { RESOURCES } from '../landing/data/resources.js';
import { CHEAT_SHEETS_PDF, CHEAT_SHEETS_PDF_NAME } from './CheatSheets';
import { CARE_MAPS_PDF, CARE_MAPS_PDF_NAME } from './CareMaps';
import { STUDY_PLANNER_PDF, STUDY_PLANNER_PDF_NAME } from './StudyPlanner';

export const LIBRARY_FILTERS = [
  'Recommended for you',
  'All',
  'Cheat Sheets',
  'Study planner',
  'Care Maps',
];

export const RECOMMENDED_FILTER = 'Recommended for you';

const cheatSheetCards = RESOURCES.map((resource) => ({
  id: resource.id,
  title: resource.title,
  description: resource.description,
  filter: 'Cheat Sheets',
  typeLabel: 'Cheat sheet',
  typeTone: 'teal',
  categoryLabel: resource.category,
  cover: resource.cover,
  coverTone: resource.color || 'teal',
  file: resource.file,
  fileName: resource.filename || resource.file.split('/').pop(),
  pages: resource.pages,
  practiceTopic: resource.title,
  canPractice: true,
}));

export const LIBRARY_RESOURCES = [
  ...cheatSheetCards,
  {
    id: 'cheat-sheets-bundle',
    title: 'PrepRX Cheat Sheets',
    description: 'High-yield pharmacology and lab value shortcuts for quick NCLEX review.',
    filter: 'Cheat Sheets',
    typeLabel: 'Cheat sheet',
    typeTone: 'teal',
    categoryLabel: 'Study Library',
    cover: null,
    coverTone: 'teal',
    file: CHEAT_SHEETS_PDF,
    fileName: CHEAT_SHEETS_PDF_NAME,
    pages: 6,
    practiceTopic: null,
    canPractice: false,
  },
  {
    id: 'care-maps',
    title: 'PrepRX Care Maps',
    description: 'Visual logic flows for the most common nursing diagnoses and interventions.',
    filter: 'Care Maps',
    typeLabel: 'Care map',
    typeTone: 'pink',
    categoryLabel: 'Clinical judgment',
    cover: null,
    coverTone: 'pink',
    file: CARE_MAPS_PDF,
    fileName: CARE_MAPS_PDF_NAME,
    pages: 14,
    practiceTopic: null,
    canPractice: false,
  },
  {
    id: 'study-planner',
    title: 'Study planner',
    description: 'Organize your NCLEX journey with our comprehensive weekly study maps.',
    filter: 'Study planner',
    typeLabel: 'Study planner',
    typeTone: 'gold',
    categoryLabel: 'Planning',
    cover: null,
    coverTone: 'gold',
    file: STUDY_PLANNER_PDF,
    fileName: STUDY_PLANNER_PDF_NAME,
    pages: 12,
    practiceTopic: null,
    canPractice: false,
  },
];
