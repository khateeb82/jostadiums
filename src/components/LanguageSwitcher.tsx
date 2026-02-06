'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className='flex gap-1 sm:gap-2 bg-white rounded-lg shadow-md p-1'>
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-md font-medium text-sm sm:text-base transition ${
          language === 'en'
            ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`}>
        EN
      </button>
      <button
        onClick={() => setLanguage('ar')}
        className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-md font-medium text-sm sm:text-base transition ${
          language === 'ar'
            ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`}>
        عربي
      </button>
    </div>
  );
}
