import { createContext, useContext, useState } from 'react';
import en from '../i18n/en.json';
import vi from '../i18n/vi.json';

const translations = { en, vi };
const I18nContext = createContext();

export function I18nProvider({ children }) {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  const toggleLang = () => setLang(l => l === 'en' ? 'vi' : 'en');

  return (
    <I18nContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
