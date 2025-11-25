'use client'

import { ReactNode } from 'react'
import { NextIntlClientProvider } from 'next-intl'
import { LocaleContextProvider, useLocale } from '@/contexts/LocaleContext'
import esMessages from '../../locales/es.json'
import enMessages from '../../locales/en.json'

const messages = {
  es: esMessages,
  en: enMessages,
}

function IntlWrapper({ children }: { children: ReactNode }) {
  const { locale, isReady } = useLocale()

  if (!isReady) {
    return <div className="min-h-screen bg-slate-900" />
  }

  return (
    <NextIntlClientProvider messages={messages[locale]} locale={locale} key={locale}>
      {children}
    </NextIntlClientProvider>
  )
}

export default function LocaleProvider({ children }: { children: ReactNode }) {
  return (
    <LocaleContextProvider>
      <IntlWrapper>{children}</IntlWrapper>
    </LocaleContextProvider>
  )
}
