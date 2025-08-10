import React, { useState } from 'react';
import { useTranslation } from '../i18n/TranslationContext';
import { SUPPORTED_LANGUAGES } from '../i18n/config';

const ChefHatIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-green-600">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-3.848 8.25 8.25 0 0 1 3-.539Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75a7.5 7.5 0 0 0 15 0m-15 0a7.5 7.5 0 0 1 15 0M12 12.75a3 3 0 0 1-3-3v-1.5a3 3 0 0 1 3-3V12Z" />
      <path d="M16.061 5.399A8.25 8.25 0 0 0 12 2.25a8.25 8.25 0 0 0-4.061 3.149" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex items-center gap-2 rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label={t('header.changeLanguage')}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502" />
        </svg>
        <span className="hidden sm:inline">{SUPPORTED_LANGUAGES[language].name}</span>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      {isOpen && (
        <div 
          className="absolute end-0 mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-20"
          onMouseLeave={() => setIsOpen(false)}
          role="menu"
        >
          <div className="py-1" role="none">
            {Object.entries(SUPPORTED_LANGUAGES).map(([langCode, langData]) => (
              <button
                key={langCode}
                onClick={() => {
                  setLanguage(langCode as keyof typeof SUPPORTED_LANGUAGES);
                  setIsOpen(false);
                }}
                className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-start"
                role="menuitem"
              >
                {langData.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
  

const Header: React.FC = () => {
    const { t } = useTranslation();
    return (
        <header className="relative text-center py-6 px-4 bg-white/50 border-b border-slate-200/80">
            <div className="absolute top-1/2 -translate-y-1/2 end-4 md:end-8 z-10">
                <LanguageSelector />
            </div>
            <div className="flex justify-center items-center gap-4 mb-2">
                <ChefHatIcon />
                <h1 className="text-5xl font-extrabold text-gray-800 tracking-tight">
                    Cuisin<span className="text-green-600">AI</span>
                </h1>
            </div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                {t('header.tagline')}
            </p>
        </header>
    );
};

export default Header;