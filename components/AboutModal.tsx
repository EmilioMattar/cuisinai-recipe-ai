
import React from 'react';
import { useTranslation } from '../i18n/TranslationContext';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  if (!isOpen) {
    return null;
  }

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fade-in-fast" 
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-modal-title"
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative transform transition-all duration-300 scale-95 animate-scale-in" 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 end-4 text-gray-400 hover:text-gray-700 transition-colors"
          aria-label={t('aboutModal.close_aria')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h2 id="about-modal-title" className="text-3xl font-bold text-gray-800 mb-4">
          {t('aboutModal.title_part1')}<span className="text-green-600">{t('aboutModal.title_part2')}</span>
        </h2>
        
        <div className="text-gray-600 space-y-4">
            <p>{t('aboutModal.p1')}</p>
            <p>{t('aboutModal.p2')}</p>
            <p>{t('aboutModal.p3')}</p>
        </div>

        <div className="mt-8 text-center">
            <button
                onClick={onClose}
                className="bg-green-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors focus:outline-none focus:ring-4 focus:ring-green-300"
            >
                {t('aboutModal.button')}
            </button>
        </div>
      </div>
    </div>
  );
};

export default AboutModal;