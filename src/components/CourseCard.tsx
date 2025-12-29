'use client'

import { CourseMetadata } from '@/types/course'
import { useTranslations } from 'next-intl'
import clsx from 'clsx'
import { BookOpenIcon, ClockIcon, UsersIcon, CalendarIcon, StarIcon } from 'lucide-react'

interface CourseCardProps {
  course: CourseMetadata
  enrolled?: boolean
}

const levelColors = {
  beginner: 'bg-green-100 text-green-800 border-green-200',
  intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  advanced: 'bg-orange-100 text-orange-800 border-orange-200',
  ninja: 'bg-purple-100 text-purple-800 border-purple-200',
}

const categoryColors = {
  'bitcoin-scripting': 'bg-orange-500',
  'lightning-network': 'bg-purple-500',
  'bitcoin-core': 'bg-blue-500',
  'protocol': 'bg-green-500',
  'nostr': 'bg-violet-500',
}

const formatIcons = {
  'self-paced': BookOpenIcon,
  'cohort': UsersIcon,
  'hybrid': CalendarIcon,
}

export default function CourseCard({ course, enrolled = false }: CourseCardProps) {
  const t = useTranslations()
  const FormatIcon = formatIcons[course.format]

  const handleEnrollment = () => {
    if (course.enrollmentUrl) {
      window.open(course.enrollmentUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className={clsx(
      'bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 flex flex-col h-full',
      enrolled && 'border-blue-300 bg-blue-50 ring-2 ring-blue-100',
      !enrolled && 'hover:border-orange-300 hover:-translate-y-2 hover:shadow-2xl'
    )}>
      {/* Header - Fixed height */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={clsx(
            'w-3 h-3 rounded-full flex-shrink-0',
            categoryColors[course.category as keyof typeof categoryColors]
          )} />
          {course.level === 'ninja' && (
            <div className="flex items-center gap-1 bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
              <StarIcon className="w-3 h-3" />
              {t('level.ninja')}
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium flex-shrink-0">
          <FormatIcon className="w-3 h-3" />
          {t(`format.${course.format}`)}
        </div>
      </div>

      {/* Title - Fixed height with line clamp */}
      <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight line-clamp-2 min-h-[3.5rem]">
        {course.title}
      </h3>
      
      {/* Description - Fixed height with line clamp */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed min-h-[4.5rem]">
        {course.description}
      </p>

      {/* Metadata - Fixed layout */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={clsx(
            'px-2 py-1 rounded-full text-xs font-medium border',
            levelColors[course.level]
          )}>
            {t(`level.${course.level}`)}
          </span>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <ClockIcon className="w-3 h-3" />
            {course.duration}
          </div>
        </div>
        
        <div className="text-xs text-gray-500 font-medium">
          {t(`categories.${course.category}`)}
        </div>
      </div>

      {/* Course Dates */}
      {(course.startDate || course.endDate) && (
        <div className="mb-3 text-xs text-gray-600 space-y-1">
          {course.startDate && (
            <div>
              <span className="font-medium">{t('course.startDate')}:</span> {course.startDate}
            </div>
          )}
          {course.endDate && (
            <div>
              <span className="font-medium">{t('course.endDate')}:</span> {course.endDate}
            </div>
          )}
        </div>
      )}

      {/* Instructor - Fixed height even if empty */}
      <div className="mb-3 text-xs text-gray-600 min-h-[1.25rem]">
        {course.instructor && (
          <>
            <span className="font-medium">{t('course.instructor')}:</span> {course.instructor}
          </>
        )}
      </div>

      {/* Prerequisites - Flex grow to push button down */}
      <div className="flex-grow">
        {course.prerequisites && course.prerequisites.length > 0 && (
          <div className="pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-1">{t('course.prerequisites')}:</p>
            <div className="flex flex-wrap gap-1">
              {course.prerequisites.map((prereq) => (
                <span 
                  key={prereq}
                  className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600"
                >
                  {prereq}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Enrollment Button - Always at bottom */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <button 
          onClick={handleEnrollment}
          disabled={!course.enrollmentUrl}
          className={clsx(
            'w-full py-2 px-4 rounded-lg font-medium text-sm transition-colors',
            enrolled
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-orange-500 text-white hover:bg-orange-600',
            !course.enrollmentUrl && 'opacity-50 cursor-not-allowed'
          )}
        >
          {enrolled ? t('course.continueLearning') : t('course.enrollNow')}
        </button>
      </div>
    </div>
  )
}
