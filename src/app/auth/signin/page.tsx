'use client'

import { signIn, getProviders } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { GithubIcon } from 'lucide-react'
import Image from 'next/image'

interface Provider {
  id: string
  name: string
}

export default function SignIn() {
  const t = useTranslations()
  const [providers, setProviders] = useState<Record<string, Provider> | null>(null)
  const [isSigningIn, setIsSigningIn] = useState(false)

  useEffect(() => {
    const setAuthProviders = async () => {
      const res = await getProviders()
      setProviders(res)
    }
    setAuthProviders()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-white rounded-lg p-2 mx-auto mb-4">
              <Image 
                src="/web-app-manifest-192x192.png" 
                alt="B4OS Logo" 
                width={64}
                height={64}
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">{t('auth.signInTitle')}</h1>
            <p className="text-gray-300">{t('auth.signInDescription')}</p>
          </div>

          {/* GitHub Sign In */}
          {providers && (
            <div className="space-y-4">
              {Object.values(providers).map((provider: Provider) => (
                <div key={provider.name}>
                  <button
                    onClick={() => {
                      setIsSigningIn(true)
                      signIn(provider.id, { callbackUrl: '/' })
                    }}
                    disabled={isSigningIn}
                    className="w-full flex items-center justify-center gap-3 bg-gray-900 hover:bg-gray-800 disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg transition-colors border border-gray-700"
                  >
                    <GithubIcon className="w-5 h-5" />
                    {isSigningIn ? t('auth.redirectingTo', { provider: provider.name }) : t('auth.continueWith', { provider: provider.name })}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Info */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-400">
              {t('auth.agreement')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
