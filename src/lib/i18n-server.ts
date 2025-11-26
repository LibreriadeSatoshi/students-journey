// Helper para obtener traducciones en el servidor
export async function getTranslations(locale: string = 'es') {
  const messages = (await import(`../../locales/${locale}.json`)).default
  return messages
}

// Helper para obtener una traducción específica por key path
export async function getTranslation(keyPath: string, locale: string = 'es'): Promise<string> {
  const messages = await getTranslations(locale)
  const keys = keyPath.split('.')
  let result: Record<string, unknown> | string = messages as Record<string, unknown>
  
  for (const key of keys) {
    if (result && typeof result === 'object') {
      result = result[key] as Record<string, unknown> | string
    } else {
      return keyPath // Retorna la key si no encuentra la traducción
    }
  }
  
  return typeof result === 'string' ? result : keyPath
}

