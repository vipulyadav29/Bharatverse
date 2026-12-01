/**
 * Text normalization and duplicate detection utilities for BharatVerse Quiz System
 */

export const normalizeQuestionText = (text = '') => {
  if (!text || typeof text !== 'string') return '';
  return text
    .toLowerCase()
    .replace(/[^\w\s\u0900-\u097F]/g, ' ') // preserve devanagari characters and alphanumeric
    .replace(/\s+/g, ' ')
    .trim();
};

export const areQuestionsDuplicate = (textA, textB) => {
  const normA = normalizeQuestionText(textA);
  const normB = normalizeQuestionText(textB);
  if (!normA || !normB) return false;
  if (normA === normB) return true;

  // Levenshtein distance similarity or token overlap
  const tokensA = new Set(normA.split(' '));
  const tokensB = new Set(normB.split(' '));
  const intersection = [...tokensA].filter(t => tokensB.has(t) && t.length > 2);
  const union = new Set([...tokensA, ...tokensB]);
  const jaccard = intersection.length / union.size;

  return jaccard > 0.85; // 85% word token overlap indicates a near duplicate
};

export const QUIZ_CATEGORIES = [
  'Ancient Indian History',
  'Indus Valley Civilization',
  'Vedic Period',
  'Mahajanapadas',
  'Maurya Empire',
  'Gupta Empire',
  'Medieval Indian History',
  'Mughal Empire',
  'Delhi Sultanate',
  'Indian Freedom Movement',
  'Famous Indian Rulers',
  'Historical Battles and Events',
  'Indian Monuments and Architecture',
  'Indian Art and Sculpture',
  'Ancient Indian Science and Mathematics',
  'Indian Culture and Traditions',
  'Buddhism and Jainism',
  'Important Historical Personalities',
  'UNESCO World Heritage Sites in India',
  'Traditional Indian Games',
];

export const QUIZ_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export const QUIZ_MODES = [
  { id: 'quick', title: 'Quick Quiz', titleHi: 'त्वरित प्रश्नोत्तरी', count: 5, duration: 5 },
  { id: 'category', title: 'Category Quiz', titleHi: 'श्रेणी प्रश्नोत्तरी', count: 10, duration: 10 },
  { id: 'daily', title: 'Daily Challenge', titleHi: 'दैनिक चुनौती', count: 10, duration: 10 },
  { id: 'mixed', title: 'Mixed History Quiz', titleHi: 'मिश्रित इतिहास प्रश्नोत्तरी', count: 15, duration: 15 },
  { id: 'difficulty', title: 'Difficulty Challenge', titleHi: 'कठिनाई चुनौती', count: 10, duration: 10 },
];
