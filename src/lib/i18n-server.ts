import { getRequestConfig } from 'next-intl/server'

// Helper para obtener traducciones en el servidor
export async function getTranslations(locale: string = 'es') {
  const messages = (await import(`../../locales/${locale}.json`)).default
  return messages
}

// Helper para obtener una traducción específica por key path
export async function getTranslation(keyPath: string, locale: string = 'es') {
  const messages = await getTranslations(locale)
  const keys = keyPath.split('.')
  let result: any = messages
  
  for (const key of keys) {
    if (result && typeof result === 'object') {
      result = result[key]
    } else {
      return keyPath // Retorna la key si no encuentra la traducción
    }
  }
  
  return result
}

