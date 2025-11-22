'use client'

import { CourseMetadata } from '@/types/course'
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
}

const formatIcons = {
  'self-paced': BookOpenIcon,
  'cohort': UsersIcon,
  'hybrid': CalendarIcon,
}

export default function CourseCard({ course, enrolled = false }: CourseCardProps) {
  const FormatIcon = formatIcons[course.format]
  
  return (
    <div className={clsx(
      'bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200',
      enrolled && 'border-blue-300 bg-blue-50 ring-2 ring-blue-100',
      !enrolled && 'hover:border-orange-300 hover:-translate-y-2 hover:shadow-2xl'
    )}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={clsx(
            'w-3 h-3 rounded-full',
            categoryColors[course.category]
          )} />
          {course.level === 'ninja' && (
            <div className="flex items-center gap-1 bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
              <StarIcon className="w-3 h-3" />
              Ninja
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
          <FormatIcon className="w-3 h-3" />
          {course.format}
        </div>
      </div>

      {/* Title and Description */}
      <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
        {course.title}
      </h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
        {course.description}
      </p>

      {/* Metadata */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={clsx(
            'px-2 py-1 rounded-full text-xs font-medium border',
            levelColors[course.level]
          )}>
            {course.level}
          </span>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <ClockIcon className="w-3 h-3" />
            {course.duration}
          </div>
        </div>
        
        <div className="text-xs text-gray-500 font-medium capitalize">
          {course.category.replace('-', ' ')}
        </div>
      </div>

      {/* Instructor */}
      {course.instructor && (
        <div className="mb-3 text-xs text-gray-600">
          <span className="font-medium">Instructor:</span> {course.instructor}
        </div>
      )}

      {/* Prerequisites */}
      {course.prerequisites && course.prerequisites.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-500 mb-1">Prerequisites:</p>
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

      {/* Enrollment Button */}
      <div className="mt-4">
        <button className={clsx(
          'w-full py-2 px-4 rounded-lg font-medium text-sm transition-colors',
          enrolled 
            ? 'bg-blue-500 text-white hover:bg-blue-600' 
            : 'bg-orange-500 text-white hover:bg-orange-600'
        )}>
          {enrolled ? 'Continue Learning' : 'Enroll Now'}
        </button>
      </div>
    </div>
  )
}
