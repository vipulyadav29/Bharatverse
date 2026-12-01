import React, { createContext, useContext, useState, useEffect } from 'react';
import i18n from '../i18n';
import { useTranslation } from 'react-i18next';

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  isHindi: false,
  t: (key) => key,
});

export const LanguageProvider = ({ children }) => {
  const { t } = useTranslation();
  const [language, setLanguageState] = useState(i18n.language || 'en');

  const setLanguage = (lng) => {
    const target = lng === 'hi' ? 'hi' : 'en';
    i18n.changeLanguage(target);
    setLanguageState(target);
    if (typeof window !== 'undefined') {
      localStorage.setItem('bharatverse_language', target);
      localStorage.setItem('i18nextLng', target);
      document.documentElement.lang = target;
    }
  };

  useEffect(() => {
    const handleLangChange = (lng) => {
      setLanguageState(lng);
    };
    i18n.on('languageChanged', handleLangChange);
    return () => {
      i18n.off('languageChanged', handleLangChange);
    };
  }, []);

  const value = {
    language,
    setLanguage,
    isHindi: language === 'hi',
    t,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
export default LanguageContext;
