import React, { createContext, useState, useCallback, useContext } from 'react';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from './config';

// Statically import all locale data from .ts files
import en from './locales/en.ts';
import de from './locales/de.ts';
import ar from './locales/ar.ts';
import he from './locales/he.ts';
import ru from './locales/ru.ts';

const translationsData = { en, de, ar, he, ru };

type Language = keyof typeof SUPPORTED_LANGUAGES;
type Direction = 'ltr' | 'rtl';

interface TranslationContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, replacements?: { [key: string]: string | number }) => string;
  direction: Direction;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

// Helper to get nested keys like "header.title"
const getNestedValue = (obj: any, key: string): string | undefined => {
    return key.split('.').reduce((acc, part) => acc && acc[part], obj);
};

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);

  const setLanguage = useCallback((lang: Language) => {
    if (SUPPORTED_LANGUAGES[lang]) {
      setLanguageState(lang);
    }
  }, []);

  const t = useCallback((key: string, replacements?: { [key: string]: string | number }) => {
    const currentTranslations = translationsData[language] || translationsData[DEFAULT_LANGUAGE];
    const translation = getNestedValue(currentTranslations, key) || key;
    
    if (!replacements) {
        return translation;
    }
    
    return Object.entries(replacements).reduce((acc, [placeholder, value]) => {
        return acc.replace(`{${placeholder}}`, String(value));
    }, translation);
  }, [language]);

  const direction = SUPPORTED_LANGUAGES[language]?.direction || 'ltr';

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t, direction }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
