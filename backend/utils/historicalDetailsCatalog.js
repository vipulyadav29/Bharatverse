import { catalogByPeriod } from './catalog/index.js';

export const historicalDetailsCatalog = catalogByPeriod;

/**
 * Normalizes input slugs or period IDs to the canonical slug.
 */
export const normalizePeriodSlug = (raw) => {
  if (!raw) return 'indus-valley-civilization';
  const clean = String(raw).toLowerCase().trim();

  // Indus Valley
  if (clean === 'indus-valley' || clean === 'indus-valley-civilization' || clean === 'indus' || clean === 'harappan') {
    return 'indus-valley-civilization';
  }
  // Vedic Period
  if (clean === 'vedic' || clean === 'vedic-period' || clean === 'vedas') {
    return 'vedic-period';
  }
  // Mahajanapadas
  if (clean === 'mahajanapadas' || clean === 'mahajanapada' || clean === 'mahajanapada-era') {
    return 'mahajanapadas';
  }
  // Maurya Empire
  if (clean === 'maurya' || clean === 'maurya-empire' || clean === 'mauryan') {
    return 'maurya-empire';
  }
  // Gupta Empire
  if (clean === 'gupta' || clean === 'gupta-empire' || clean === 'guptas') {
    return 'gupta-empire';
  }
  // Delhi Sultanate
  if (clean === 'delhi-sultanate' || clean === 'sultanate' || clean === 'delhi_sultanate') {
    return 'delhi-sultanate';
  }
  // Mughal Empire
  if (clean === 'mughal' || clean === 'mughal-empire' || clean === 'mughals') {
    return 'mughal-empire';
  }
  // Maratha Empire
  if (clean === 'maratha' || clean === 'maratha-empire' || clean === 'marathas' || clean === 'shivaji') {
    return 'maratha-empire';
  }
  // Freedom Struggle
  if (clean === 'freedom-struggle' || clean === 'freedom' || clean === 'independence' || clean === 'national-movement') {
    return 'freedom-struggle';
  }
  // Modern India
  if (clean === 'modern-india' || clean === 'modern' || clean === 'republic-india' || clean === 'contemporary-india') {
    return 'modern-india';
  }

  // Check if it directly matches a catalog key
  if (catalogByPeriod[clean]) {
    return clean;
  }

  return clean;
};

export default historicalDetailsCatalog;
