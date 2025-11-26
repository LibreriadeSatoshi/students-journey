import { getRequestConfig } from 'next-intl/server'
import { cookies, headers } from 'next/headers'
import { defaultLocale, locales, type Locale } from './config'

export default getRequestConfig(async () => {
  // Priority 1: Get locale from cookie
  const cookieStore = await cookies()
  const localeCookie = cookieStore.get('NEXT_LOCALE')?.value

  // If cookie exists and is valid, use it (highest priority)
  if (localeCookie && locales.includes(localeCookie as Locale)) {
    return {
      locale: localeCookie as Locale,
      messages: (await import(`../../locales/${localeCookie}.json`)).default,
    }
  }

  // Priority 2: Detect from Accept-Language header
  const headersList = await headers()
  const acceptLanguage = headersList.get('accept-language')

  let locale: Locale = defaultLocale

  if (acceptLanguage) {
    // Parse accept-language header to find best match
    const languages = acceptLanguage.split(',').map(lang => {
      const parts = lang.trim().split(';')
      return parts[0].split('-')[0]
    })

    // Find first matching locale
    for (const lang of languages) {
      if (locales.includes(lang as Locale)) {
        locale = lang as Locale
        break
      }
    }
  }

  return {
    locale,
    messages: (await import(`../../locales/${locale}.json`)).default,
  }
})
