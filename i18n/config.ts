export const SUPPORTED_LANGUAGES = {
  en: { name: 'English', direction: 'ltr' as const },
  de: { name: 'Deutsch', direction: 'ltr' as const },
  ar: { name: 'العربية', direction: 'rtl' as const },
  he: { name: 'עברית', direction: 'rtl' as const },
  ru: { name: 'Русский', direction: 'ltr' as const },
};

export const DEFAULT_LANGUAGE: keyof typeof SUPPORTED_LANGUAGES = 'en';
