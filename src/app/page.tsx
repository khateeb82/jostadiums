'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className='min-h-screen flex items-center justify-center bg-white'>
      <div className='absolute top-4 right-4'>
        <LanguageSwitcher />
      </div>

      <main className='bg-white p-12 rounded-3xl shadow-2xl text-center max-w-lg'>
        <h1 className='text-4xl font-bold text-gray-800 mb-4'>{t('home.title')}</h1>
        <p className='text-gray-600 mb-8 text-lg'>{t('home.description')}</p>
        <div className='space-y-4'>
          <Link
            href='/login'
            className='block w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition'>
            {t('home.loginButton')}
          </Link>
          <Link
            href='/register'
            className='block w-full border-2 border-green-500 text-green-600 py-3 rounded-lg font-semibold hover:bg-green-50 transition'>
            {t('home.registerButton')}
          </Link>
        </div>
      </main>
    </div>
  );
}
