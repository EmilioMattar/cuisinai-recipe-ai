import React from 'react';
import { useTranslation } from '../i18n/TranslationContext';

interface ErrorDisplayProps {
  message: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  const { t } = useTranslation();
  if (!message) return null;

  return (
    <div className="bg-red-100 border-s-4 border-red-500 text-red-700 p-4 my-6 rounded-md shadow-md" role="alert">
        <div className="flex">
            <div className="py-1">
                <svg className="h-6 w-6 text-red-500 me-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <div>
                <p className="font-bold">{t('error.title')}</p>
                <p className="text-sm">{message}</p>
            </div>
        </div>
    </div>
  );
};

export default ErrorDisplay;