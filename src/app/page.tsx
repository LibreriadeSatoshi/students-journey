'use client'

import { useState } from 'react'
import Link from "next/link"
import Image from "next/image"
import { useTranslations } from 'next-intl'
import { allChallenges } from "@/lib/challenges"
import { allCourses } from "@/courses"
import ChallengeCard from "@/components/ChallengeCard"
import CourseCard from "@/components/CourseCard"
import UserProfile from "@/components/UserProfile"
import LanguageSwitcher from "@/components/LanguageSwitcher"
import { RocketIcon, CodeIcon, ZapIcon, BookOpenIcon, UsersIcon, CalendarIcon, ArrowRightIcon, PlayIcon, GraduationCapIcon } from "lucide-react"

export default function Home() {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<'challenges' | 'courses'>('challenges')
  const beginnerChallenges = allChallenges.filter(c => c.metadata.difficulty === 'beginner')
  const intermediateChallenges = allChallenges.filter(c => c.metadata.difficulty === 'intermediate')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      {/* Header */}
      <header className="bg-white/5 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-lg p-1 flex items-center justify-center shadow-lg">
                  <Image 
                    src="/web-app-manifest-192x192.png" 
                    alt={t('common.appName')} 
                    width={40}
                    height={40}
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">{t('common.appName')}</h1>
                  <p className="text-orange-300 text-sm font-medium">{t('common.appSubtitle')}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <LanguageSwitcher variant="dark" />
                <UserProfile variant="dark" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center text-white mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-orange-300 bg-clip-text text-transparent">
            {t('home.title')}
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            {t('home.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* <Link 
              href="/start" 
              className="inline-flex items-center gap-2 bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-all duration-300 shadow-lg transform hover:scale-105"
            >
              <RocketIcon className="w-5 h-5" />
              {t('home.acceptChallenge')}
            </Link>
            <Link
              href="/challenges"
              className="inline-flex items-center gap-2 bg-white/10 text-white px-8 py-4 rounded-lg font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <BookOpenIcon className="w-5 h-5" />
              {t('home.exploreChallenge')}
            </Link> */}
          </div>
        </div>

        {/* Stats */}
        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 text-center border border-white/10 hover:border-orange-500/50 transition-colors">
            <div className="flex justify-center mb-3">
              <CodeIcon className="w-8 h-8 text-orange-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{allChallenges.length}</div>
            <div className="text-gray-300">{t('home.stats.challenges')}</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 text-center border border-white/10 hover:border-orange-500/50 transition-colors">
            <div className="flex justify-center mb-3">
              <GraduationCapIcon className="w-8 h-8 text-orange-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{allCourses.length}</div>
            <div className="text-gray-300">{t('home.stats.courses')}</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 text-center border border-white/10 hover:border-orange-500/50 transition-colors">
            <div className="flex justify-center mb-3">
              <UsersIcon className="w-8 h-8 text-orange-400" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{t('home.stats.free')}</div>
            <div className="text-gray-300">{t('home.stats.freeDescription')}</div>
          </div>
        </div> */}
      </section>

      {/* Featured Content with Tabs */}
      <section className="container mx-auto px-6 pb-16">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          {/* Tabs */}
          <div className="flex items-center gap-4 mb-8 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('challenges')}
              className={`flex items-center gap-2 pb-4 px-2 font-semibold transition-colors border-b-2 -mb-[2px] ${
                activeTab === 'challenges'
                  ? 'text-orange-600 border-orange-500'
                  : 'text-gray-500 border-transparent hover:text-gray-700'
              }`}
            >
              <ZapIcon className="w-5 h-5" />
              {t('home.featuredChallenges')}
            </button>
            <button
              onClick={() => setActiveTab('courses')}
              className={`flex items-center gap-2 pb-4 px-2 font-semibold transition-colors border-b-2 -mb-[2px] ${
                activeTab === 'courses'
                  ? 'text-orange-600 border-orange-500'
                  : 'text-gray-500 border-transparent hover:text-gray-700'
              }`}
            >
              <GraduationCapIcon className="w-5 h-5" />
              {t('home.featuredCourses')}
            </button>
          </div>

          {/* Challenges Tab */}
          {activeTab === 'challenges' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {allChallenges.map((challenge) => (
                  <ChallengeCard 
                    key={challenge.metadata.id} 
                    challenge={challenge.metadata}
                    locked={challenge.metadata.difficulty !== 'beginner'}
                  />
                ))}
              </div>

              <div className="text-center mt-8">
                {/* <Link 
                  href="/start" 
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg transform hover:scale-105"
                >
                  <RocketIcon className="w-5 h-5" />
                  {t('home.startFromBeginning')}
                  <ArrowRightIcon className="w-4 h-4" />
                </Link> */}
                <div className="mt-4">
                  <Link
                    href="/challenges"
                    className="inline-flex items-center gap-1 text-gray-600 hover:text-gray-900 text-sm transition-colors"
                  >
                    {t('home.exploreAllChallenges')}
                    <ArrowRightIcon className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </>
          )}

          {/* Courses Tab */}
          {activeTab === 'courses' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {allCourses.map((course) => (
                <CourseCard key={course.metadata.id} course={course.metadata} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/5 backdrop-blur-sm text-gray-300 border-t border-white/10">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center">
            <p className="mb-2 font-medium">{t('home.footer.title')}</p>
            <p className="text-sm text-gray-400">{t('home.footer.subtitle')}</p>
          </div>
        </div>
        </footer>
      </div>
  )
}
