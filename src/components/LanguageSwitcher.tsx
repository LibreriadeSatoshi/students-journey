'use client'

import { useLocale } from 'next-intl'
import { useRouter } from 'next/navigation'
import { locales, type Locale } from '@/i18n/config'
import { GlobeIcon } from 'lucide-react'

interface LanguageSwitcherProps {
  variant?: 'light' | 'dark'
}

export default function LanguageSwitcher({ variant = 'light' }: LanguageSwitcherProps) {
  const locale = useLocale()
  const router = useRouter()

  const handleLanguageChange = (newLocale: Locale) => {
    if (newLocale === locale) return

    // Update cookie
    document.cookie = `NEXT_LOCALE=${newLocale};path=/;max-age=31536000`

    // Reload page to apply new locale
    window.location.reload()
  }

  const isDark = variant === 'dark'

  return (
    <div className="flex items-center gap-2">
      <GlobeIcon className={`w-5 h-5 ${isDark ? 'text-white' : 'text-gray-700'}`} />
      <select
        value={locale}
        onChange={(e) => handleLanguageChange(e.target.value as Locale)}
        className={`bg-transparent text-sm font-medium outline-none cursor-pointer border-none ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}
      >
        {locales.map((loc) => (
          <option key={loc} value={loc} className={isDark ? 'bg-gray-900' : 'bg-white'}>
            {loc.toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  )
}
