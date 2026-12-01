/**
 * BharatVerse Backend Historical Image Mapping System
 * Single Source of Truth for all historical monuments and locations in the backend
 */

export const MONUMENT_IMAGE_MAP = {
  // Freedom Era Memorials
  'cellular-jail': '/assets/monument-cellular-jail.jpg',
  'cellular-jail-national-memorial': '/assets/monument-cellular-jail.jpg',
  'hriday-kunj': '/assets/monument-hriday-kunj.jpg',
  'hriday-kunj-sabarmati-ashram': '/assets/monument-hriday-kunj.jpg',
  'sabarmati-ashram': '/assets/monument-hriday-kunj.jpg',
  'jallianwala-bagh': '/assets/monument-jallianwala-bagh.jpg',
  'india-gate': '/assets/monument-india-gate.jpg',

  // Forts & Citadels
  'red-fort': '/assets/monument-red-fort.jpg',
  'amber-fort': '/assets/monument-amber-fort.jpg',
  'agra-fort': '/assets/monument-agra-fort.jpg',
  'mehrangarh-fort': '/assets/monument-mehrangarh-fort.jpg',
  'chittorgarh-fort': '/assets/monument-chittorgarh.jpg',
  'golconda-fort': '/assets/monument-golconda-fort.jpg',
  'gwalior-fort': '/assets/monument-gwalior-fort.jpg',
  'jaisalmer-fort': '/assets/monument-jaisalmer-fort.jpg',

  // Temples & Sacred Shrines
  'golden-temple': '/assets/monument-golden-temple.jpg',
  'meenakshi-temple': '/assets/monument-meenakshi-temple.jpg',
  'brihadeeswarar-temple': '/assets/monument-brihadeeswarar.jpg',
  'konark-sun-temple': '/assets/monument-konark-sun-temple.jpg',
  'jagannath-temple': '/assets/monument-jagannath-temple.jpg',
  'somnath-temple': '/assets/monument-somnath-temple.jpg',
  'kedarnath-temple': '/assets/monument-kedarnath-temple.jpg',
  'sun-temple-modhera': '/assets/monument-modhera-sun-temple.jpg',
  'kamakhya-temple': '/assets/monument-kamakhya-temple.jpg',
  'khajuraho-temples': '/assets/monument-khajuraho.jpg',

  // Buddhist & Classical Epochs
  'sanchi-stupa': '/assets/monument-sanchi-stupa.jpg',
  'mahabodhi-temple': '/assets/monument-mahabodhi.jpg',
  'nalanda-ruins': '/assets/monument-nalanda.jpg',

  // Palaces
  'city-palace-udaipur': '/assets/monument-city-palace-udaipur.jpg',
  'city-palace-jaipur': '/assets/monument-city-palace-jaipur.jpg',
  'mysore-palace': '/assets/monument-mysore-palace.jpg',
  'umaid-bhawan-palace': '/assets/monument-umaid-bhawan.jpg',
  'hawa-mahal': '/assets/monument-hawa-mahal.jpg',

  // Rock-Cut Caves
  'ajanta-caves': '/assets/monument-ajanta-caves.jpg',
  'ellora-caves': '/assets/monument-ellora-caves.jpg',
  'elephanta-caves': '/assets/monument-elephanta-caves.jpg',
  'badami-caves': '/assets/monument-badami-caves.jpg',
  'udayagiri-caves': '/assets/monument-udayagiri-caves.jpg',

  // Tombs & Towers
  'taj-mahal': '/assets/monument-taj-mahal.jpg',
  'qutub-minar': '/assets/monument-qutb-minar.jpg',
  'humayuns-tomb': '/assets/monument-humayuns-tomb.jpg',
  'charminar': '/assets/monument-charminar.jpg',

  // Ancient Archaeological Excavations
  'dholavira': '/assets/monument-dholavira.jpg',
  'harappa': '/assets/monument-harappa.jpg',
  'hampi': '/assets/monument-hampi.jpg',
  'rani-ki-vav': '/assets/monument-rani-ki-vav.jpg',

  // Colonial & Modern Architecture
  'gateway-of-india': '/assets/monument-gateway-of-india.jpg',
  'victoria-memorial': '/assets/monument-victoria-memorial.jpg',
  'fatehpur-sikri': '/assets/monument-fatehpur-sikri.jpg',
};

export const normalizeKey = (str = '') => {
  return String(str).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
};

export const getVerifiedMonumentImage = (slugOrName, category = '') => {
  const key = normalizeKey(slugOrName);
  if (MONUMENT_IMAGE_MAP[key]) return MONUMENT_IMAGE_MAP[key];

  for (const [k, v] of Object.entries(MONUMENT_IMAGE_MAP)) {
    if (key.includes(k) || k.includes(key)) return v;
  }

  const cat = String(category).toLowerCase();
  if (cat.includes('fort')) return '/assets/monument-chittorgarh.jpg';
  if (cat.includes('cave')) return '/assets/monument-ajanta-caves.jpg';
  if (cat.includes('palace')) return '/assets/monument-city-palace-jaipur.jpg';
  if (cat.includes('unesco')) return '/assets/monument-taj-mahal.jpg';
  return '/assets/topics/indian-temple-architecture.jpg';
};

export default {
  MONUMENT_IMAGE_MAP,
  getVerifiedMonumentImage,
};
