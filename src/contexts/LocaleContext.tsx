'use client'

import { createContext, useContext, ReactNode, useEffect, useState } from 'react'

type Locale = 'es' | 'en'

interface LocaleContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  isReady: boolean
}

const LocaleContext = createContext<LocaleContextType | null>(null)

export function LocaleContextProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('es')
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('locale') as Locale | null
    if (saved === 'es' || saved === 'en') {
      setLocaleState(saved)
    }
    setIsReady(true)
  }, [])

  const setLocale = (newLocale: Locale) => {
    localStorage.setItem('locale', newLocale)
    setLocaleState(newLocale)
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, isReady }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useLocale must be used within LocaleContextProvider')
  }
  return context
}
