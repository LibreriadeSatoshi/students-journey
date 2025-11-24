import { getRequestConfig } from 'next-intl/server'
import { defaultLocale, type Locale } from './config'

export default getRequestConfig(async ({ requestLocale }) => {
  // This typically corresponds to the `[locale]` segment
  let locale = await requestLocale

  // Fallback to default locale if undefined
  if (!locale) {
    locale = defaultLocale
  }

  return {
    locale,
    messages: (await import(`../../locales/${locale}.json`)).default,
  }
})
