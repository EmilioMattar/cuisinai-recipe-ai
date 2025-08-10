import React from 'react';
import { useTranslation } from '../i18n/TranslationContext';

interface FooterProps {
  onAboutClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAboutClick }) => {
  const { t } = useTranslation();
  return (
    <footer className="w-full text-center py-8 mt-16 border-t border-slate-200">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-sm text-slate-500">
          {t('footer.copyright', { year: new Date().getFullYear() })}
        </p>
        <button 
          onClick={onAboutClick}
          className="text-sm text-slate-500 hover:text-green-600 font-medium transition-colors"
        >
          {t('footer.about')}
        </button>
      </div>
    </footer>
  );
};

export default Footer;