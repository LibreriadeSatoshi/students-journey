'use client'

import { useState } from 'react'
import { Globe } from 'lucide-react'
import { useLocale } from '@/contexts/LocaleContext'

interface LanguageSwitcherProps {
  variant?: 'light' | 'dark'
}

export default function LanguageSwitcher({ variant = 'dark' }: LanguageSwitcherProps) {
  const { locale, setLocale, isReady } = useLocale()
  const [isOpen, setIsOpen] = useState(false)

  const switchLocale = (newLocale: 'es' | 'en') => {
    setLocale(newLocale)
    setIsOpen(false)
  }

  // Don't render until ready to avoid hydration issues
  if (!isReady) {
    return null
  }

  const isDark = variant === 'dark'

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
          isDark ? 'hover:bg-white/20' : 'hover:bg-gray-100'
        }`}
        aria-label="Change language"
      >
        <Globe 
          className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-700'}`} 
        />
        <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-700'}`}>
          {locale === 'es' ? 'ES' : 'EN'}
        </span>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
            <button
              onClick={() => switchLocale('es')}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2 ${
                locale === 'es' ? 'font-semibold text-orange-600 bg-orange-50' : 'text-gray-700'
              }`}
            >
              Español
            </button>
            <button
              onClick={() => switchLocale('en')}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2 ${
                locale === 'en' ? 'font-semibold text-orange-600 bg-orange-50' : 'text-gray-700'
              }`}
            >
              English
            </button>
          </div>
        </>
      )}
    </div>
  )
}
