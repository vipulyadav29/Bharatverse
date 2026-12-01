import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from './locales/en/translation.json';
import hiTranslation from './locales/hi/translation.json';

const getInitialLanguage = () => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('bharatverse_language') || localStorage.getItem('i18nextLng');
    if (saved && saved.startsWith('hi')) return 'hi';
  }
  return 'en';
};

const initialLang = getInitialLanguage();

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslation,
      },
      hi: {
        translation: hiTranslation,
      },
    },
    lng: initialLang,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

if (typeof window !== 'undefined') {
  document.documentElement.lang = initialLang;
  localStorage.setItem('bharatverse_language', initialLang);
}

i18n.on('languageChanged', (lng) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('bharatverse_language', lng);
    localStorage.setItem('i18nextLng', lng);
    document.documentElement.lang = lng;
    window.dispatchEvent(new CustomEvent('bharatverse_language_change', { detail: { language: lng } }));
  }
});

export default i18n;
