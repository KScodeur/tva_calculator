import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="flex space-x-2">
      <button
        className={`px-3 py-1 rounded-md text-sm font-medium ${i18n.language === 'fr' ? 'bg-accent text-text-h dark:text-white border-2 border-accent-dark' : 'bg-gray-300 text-gray-800 dark:bg-gray-700 dark:text-gray-200 border-2 border-transparent'}`}
        onClick={() => changeLanguage('fr')}
      >
        FR
      </button>
      <button
        className={`px-3 py-1 rounded-md text-sm font-medium ${i18n.language === 'en' ? 'bg-accent text-text-h dark:text-white border-2 border-accent-dark' : 'bg-gray-300 text-gray-800 dark:bg-gray-700 dark:text-gray-200 border-2 border-transparent'}`}
        onClick={() => changeLanguage('en')}
      >
        EN
      </button>
      <button
        className={`px-3 py-1 rounded-md text-sm font-medium ${i18n.language === 'es' ? 'bg-accent text-text-h dark:text-white border-2 border-accent-dark' : 'bg-gray-300 text-gray-800 dark:bg-gray-700 dark:text-gray-200 border-2 border-transparent'}`}
        onClick={() => changeLanguage('es')}
      >
        ES
      </button>
    </div>
  );
};

export default LanguageSwitcher;