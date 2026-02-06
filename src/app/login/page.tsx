'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Login attempt:', { email, password });
      setIsLoading(false);
      // router.push('/dashboard'); // Redirect after login
    }, 1000);
  };

  return (
    <div
      className='min-h-screen flex items-center justify-center bg-white bg-cover bg-center bg-no-repeat px-4'
      style={{ backgroundImage: 'url(/images/ml3ab.jpg)' }}>
      <div className='absolute top-4 right-4 md:top-8 md:right-8 z-10'>
        <LanguageSwitcher />
      </div>

      <div className='w-full max-w-md'>
        <div
          className='p-5 rounded-2xl shadow-2xl backdrop-blur-sm'
          style={{ backgroundColor: '#fcf3e1' }}>
          <div className='text-center mb-4'>
            <div className='flex justify-center'>
              <Image
                src='/images/logo.png'
                alt='JoStadiums Logo'
                width={192}
                height={192}
                priority
                className='object-contain'
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
              <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-2'>
                {t('login.emailLabel')}
              </label>
              <input
                id='email'
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-white'
                placeholder={t('login.emailPlaceholder')}
              />
            </div>

            <div>
              <label htmlFor='password' className='block text-sm font-medium text-gray-700 mb-2'>
                {t('login.passwordLabel')}
              </label>
              <input
                id='password'
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition bg-white'
                placeholder={t('login.passwordPlaceholder')}
              />
            </div>

            <div className='flex items-center justify-between'>
              <label className='flex items-center'>
                <input
                  type='checkbox'
                  className='w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500'
                />
                <span className='mx-2 text-sm text-gray-600'>{t('login.rememberMe')}</span>
              </label>
              <a href='#' className='text-sm text-green-600 hover:text-green-700'>
                {t('login.forgotPassword')}
              </a>
            </div>

            <button
              type='submit'
              disabled={isLoading}
              className='w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed'>
              {isLoading ? t('login.loggingIn') : t('login.loginButton')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
