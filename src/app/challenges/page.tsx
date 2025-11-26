'use client'

import { useState } from 'react'
import Link from 'next/link'
import { allChallenges, challengeCategories, challengeDifficulties } from '@/lib/challenges'
import { allCourses, courseCategories, courseLevels, courseFormats } from '@/courses'
import ChallengeCard from '@/components/ChallengeCard'
import CourseCard from '@/components/CourseCard'
import UserProfile from '@/components/UserProfile'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import ProtectedRoute from '@/components/ProtectedRoute'
import { CodeIcon, FilterIcon, XIcon, HomeIcon, BookOpenIcon } from 'lucide-react'
import Image from 'next/image'
import clsx from 'clsx'

const categories = ['all', ...challengeCategories] as const
const difficulties = ['all', ...challengeDifficulties] as const
const courseCats = ['all', ...courseCategories] as const
const levels = ['all', ...courseLevels] as const
const formats = ['all', ...courseFormats] as const

type ViewMode = 'challenges' | 'courses'

export default function ChallengesPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('challenges')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all')
  const [selectedCourseCategory, setSelectedCourseCategory] = useState<string>('all')
  const [selectedLevel, setSelectedLevel] = useState<string>('all')
  const [selectedFormat, setSelectedFormat] = useState<string>('all')

  const filteredChallenges = allChallenges.filter(challenge => {
    const categoryMatch = selectedCategory === 'all' || challenge.metadata.category === selectedCategory
    const difficultyMatch = selectedDifficulty === 'all' || challenge.metadata.difficulty === selectedDifficulty
    return categoryMatch && difficultyMatch
  })

  const filteredCourses = allCourses.filter(course => {
    const categoryMatch = selectedCourseCategory === 'all' || course.metadata.category === selectedCourseCategory
    const levelMatch = selectedLevel === 'all' || course.metadata.level === selectedLevel
    const formatMatch = selectedFormat === 'all' || course.metadata.format === selectedFormat
    return categoryMatch && levelMatch && formatMatch
  })

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white rounded-lg p-1 flex items-center justify-center shadow-sm border border-gray-200">
                <Image 
                  src="/web-app-manifest-192x192.png" 
                  alt="B4OS Logo" 
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">B4OS Challenges & Courses</h1>
                <p className="text-sm text-orange-600 font-medium">Developer Journey</p>
              </div>
            </Link>
            <div className="flex items-center gap-6">
              <nav className="flex gap-6">
                <Link href="/" className="flex items-center gap-1 text-gray-600 hover:text-gray-900 transition-colors">
                  <HomeIcon className="w-4 h-4" />
                  Home
                </Link>
                <Link href="/challenges" className="flex items-center gap-1 text-orange-500 font-medium">
                  <CodeIcon className="w-4 h-4" />
                  Challenges
                </Link>
              </nav>
              <div className="flex items-center gap-4">
                <LanguageSwitcher />
                <UserProfile />
              </div>
            </div>
          </div>
        </div>
      </header>

        <div className="container mx-auto px-6 py-8">
          {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Learning Path</h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Master Bitcoin and Lightning Network development through practical programming challenges, self-paced courses, and cohort-based learning.
            Build real-world skills needed for the B4OS program.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex gap-4 border-b border-gray-200">
            <button
              onClick={() => setViewMode('challenges')}
              className={clsx(
                'flex items-center gap-2 px-6 py-3 font-medium transition-colors border-b-2',
                viewMode === 'challenges'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              )}
            >
              <CodeIcon className="w-5 h-5" />
              Challenges ({allChallenges.length})
            </button>
            <button
              onClick={() => setViewMode('courses')}
              className={clsx(
                'flex items-center gap-2 px-6 py-3 font-medium transition-colors border-b-2',
                viewMode === 'courses'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              )}
            >
              <BookOpenIcon className="w-5 h-5" />
              Courses ({allCourses.length})
            </button>
          </div>
        </div>

        {/* Filters */}
        {viewMode === 'challenges' && (
        <div className="bg-white rounded-xl p-6 mb-8 shadow-lg border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <FilterIcon className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Filter Challenges</h3>
          </div>
          <div className="flex flex-col md:flex-row gap-6">
            {/* Category Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' 
                      ? 'All Categories' 
                      : category.split('-').map(word => 
                          word.charAt(0).toUpperCase() + word.slice(1)
                        ).join(' ')
                    }
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty}>
                    {difficulty === 'all'
                      ? 'All Difficulties'
                      : difficulty.charAt(0).toUpperCase() + difficulty.slice(1)
                    }
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Showing {filteredChallenges.length} challenge{filteredChallenges.length !== 1 ? 's' : ''}
            </span>
            <button
              onClick={() => {
                setSelectedCategory('all')
                setSelectedDifficulty('all')
              }}
              className="flex items-center gap-1 text-sm text-orange-500 hover:text-orange-600 font-medium transition-colors"
            >
              <XIcon className="w-4 h-4" />
              Clear filters
            </button>
          </div>
        </div>
        )}

        {/* Courses Filters */}
        {viewMode === 'courses' && (
        <div className="bg-white rounded-xl p-6 mb-8 shadow-lg border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <FilterIcon className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Filter Courses</h3>
          </div>
          <div className="flex flex-col md:flex-row gap-6">
            {/* Category Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={selectedCourseCategory}
                onChange={(e) => setSelectedCourseCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {courseCats.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' 
                      ? 'All Categories' 
                      : category.split('-').map(word => 
                          word.charAt(0).toUpperCase() + word.slice(1)
                        ).join(' ')
                    }
                  </option>
                ))}
              </select>
            </div>

            {/* Level Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Level
              </label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {levels.map(level => (
                  <option key={level} value={level}>
                    {level === 'all'
                      ? 'All Levels'
                      : level.charAt(0).toUpperCase() + level.slice(1)
                    }
                  </option>
                ))}
              </select>
            </div>

            {/* Format Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Format
              </label>
              <select
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {formats.map(format => (
                  <option key={format} value={format}>
                    {format === 'all'
                      ? 'All Formats'
                      : format.charAt(0).toUpperCase() + format.slice(1)
                    }
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
            </span>
            <button
              onClick={() => {
                setSelectedCourseCategory('all')
                setSelectedLevel('all')
                setSelectedFormat('all')
              }}
              className="flex items-center gap-1 text-sm text-orange-500 hover:text-orange-600 font-medium transition-colors"
            >
              <XIcon className="w-4 h-4" />
              Clear filters
            </button>
          </div>
        </div>
        )}

        {/* Challenges Grid */}
        {viewMode === 'challenges' && (
          filteredChallenges.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredChallenges.map((challenge, index) => (
                <ChallengeCard
                  key={challenge.metadata.id}
                  challenge={challenge.metadata}
                  locked={index > 0 && challenge.metadata.difficulty !== 'beginner'}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No challenges found
              </h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your filters to see more challenges.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all')
                  setSelectedDifficulty('all')
                }}
                className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                <XIcon className="w-4 h-4" />
                Clear filters
              </button>
            </div>
          )
        )}

        {/* Courses Grid */}
        {viewMode === 'courses' && (
          filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.metadata.id}
                  course={course.metadata}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No courses found
              </h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your filters to see more courses.
              </p>
              <button
                onClick={() => {
                  setSelectedCourseCategory('all')
                  setSelectedLevel('all')
                  setSelectedFormat('all')
                }}
                className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                <XIcon className="w-4 h-4" />
                Clear filters
              </button>
            </div>
          )
        )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
