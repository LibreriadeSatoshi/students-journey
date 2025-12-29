'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { AssignmentAttemptStats } from '@/types/assignment'
import { ClipboardListIcon, CrownIcon, Loader2Icon, ExternalLinkIcon, CheckCircleIcon, XCircleIcon, TargetIcon } from 'lucide-react'
import clsx from 'clsx'

interface SupabaseQueryDebug {
  query: string
  filters: Record<string, unknown>
  rowsReturned: number
  durationMs: number
  timestamp: string
  error: string | null
}

interface UserAssignmentsResponse {
  assignments: AssignmentAttemptStats[]
  authenticated: boolean
  username?: string
  error?: string
  debug?: SupabaseQueryDebug
}

interface AssignmentCardProps {
  assignment: AssignmentAttemptStats
}

function AssignmentCard({ assignment }: AssignmentCardProps) {
  const points = Number(assignment.points_available ?? 0)
  const hasPoints = !isNaN(points) && points > 0
  const successRate = assignment.success_rate_percentage ?? 0
  const isSuccessful = assignment.successful_attempts > 0

  const getSuccessRateColor = (rate: number) => {
    if (rate >= 80) return 'text-green-600'
    if (rate >= 50) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getSuccessRateBgColor = (rate: number) => {
    if (rate >= 80) return 'bg-green-100'
    if (rate >= 50) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 hover:border-orange-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={clsx(
            'w-3 h-3 rounded-full',
            isSuccessful ? 'bg-green-500' : 'bg-yellow-500'
          )} />
        </div>
        {hasPoints && (
          <div className="flex items-center gap-1 bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
            <CrownIcon className="w-3 h-3" />
            {points} pts
          </div>
        )}
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight line-clamp-2 min-h-[3.5rem]">
        {assignment.name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
      </h3>

      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="text-center p-2 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
            <TargetIcon className="w-3 h-3" />
          </div>
          <div className="text-lg font-bold text-gray-900">{assignment.total_attempts}</div>
          <div className="text-xs text-gray-500">Intentos</div>
        </div>
        <div className="text-center p-2 bg-green-50 rounded-lg">
          <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
            <CheckCircleIcon className="w-3 h-3" />
          </div>
          <div className="text-lg font-bold text-green-600">{assignment.successful_attempts}</div>
          <div className="text-xs text-gray-500">Exitosos</div>
        </div>
        <div className="text-center p-2 bg-red-50 rounded-lg">
          <div className="flex items-center justify-center gap-1 text-red-600 mb-1">
            <XCircleIcon className="w-3 h-3" />
          </div>
          <div className="text-lg font-bold text-red-600">{assignment.failed_attempts}</div>
          <div className="text-xs text-gray-500">Fallidos</div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <span className={clsx(
          'px-3 py-1 rounded-full text-sm font-medium',
          getSuccessRateBgColor(successRate),
          getSuccessRateColor(successRate)
        )}>
          {successRate.toFixed(0)}% Tasa de éxito
        </span>
        <span className={clsx(
          'px-2 py-1 rounded-full text-xs font-medium border',
          isSuccessful ? 'bg-green-100 text-green-800 border-green-200' : 'bg-yellow-100 text-yellow-800 border-yellow-200'
        )}>
          {isSuccessful ? 'Completado' : 'Pendiente'}
        </span>
      </div>

      <div className="flex-grow" />

      {assignment.repo_url && (
        <a
          href={assignment.repo_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors mt-4"
        >
          <ExternalLinkIcon className="w-4 h-4" />
          Ver Repositorio
        </a>
      )}
    </div>
  )
}

export default function UserAssignmentsSection() {
  const { data: session, status } = useSession()
  const t = useTranslations()
  const [assignments, setAssignments] = useState<AssignmentAttemptStats[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchAssignments() {
      if (status === 'loading') return
      if (!session) {
        setLoading(false)
        return
      }

      try {
        const response = await fetch('/api/user-assignments')
        const data: UserAssignmentsResponse = await response.json()

        if (data.debug) {
          console.log('[Supabase Query] User assignments:', data.debug)
        }

        if (data.error) {
          setError(data.error)
        } else {
          setAssignments(data.assignments || [])
        }
      } catch (err) {
        console.error('Error fetching assignments:', err)
        setError('Error al cargar los desafíos asignados')
      } finally {
        setLoading(false)
      }
    }

    fetchAssignments()
  }, [session, status])

  // Don't render anything if user is not logged in
  if (status === 'loading') {
    return null
  }

  if (!session) {
    return null
  }

  // Show loading state
  if (loading) {
    return (
      <section className="container mx-auto px-6 pb-8">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <div className="flex items-center gap-3 mb-8">
            <ClipboardListIcon className="w-6 h-6 text-blue-500" />
            <h3 className="text-2xl font-bold text-gray-900">{t('home.yourAssignments')}</h3>
          </div>
          <div className="flex items-center justify-center py-12">
            <Loader2Icon className="w-8 h-8 text-orange-500 animate-spin" />
          </div>
        </div>
      </section>
    )
  }

  // Show error state
  if (error) {
    return (
      <section className="container mx-auto px-6 pb-8">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <div className="flex items-center gap-3 mb-8">
            <ClipboardListIcon className="w-6 h-6 text-blue-500" />
            <h3 className="text-2xl font-bold text-gray-900">{t('home.yourAssignments')}</h3>
          </div>
          <p className="text-gray-500 text-center py-8">{error}</p>
        </div>
      </section>
    )
  }

  return (
    <section className="container mx-auto px-6 pb-8">
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
        <div className="flex items-center gap-3 mb-8">
          <ClipboardListIcon className="w-6 h-6 text-blue-500" />
          <h3 className="text-2xl font-bold text-gray-900">{t('home.yourAssignments')}</h3>
        </div>

        {assignments.length === 0 ? (
          <div className="text-center py-12">
            <ClipboardListIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No tienes desafíos asignados todavía</p>
            <p className="text-gray-400 text-sm mt-2">Tus desafíos de GitHub Classroom aparecerán aquí</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {assignments.map((assignment, index) => (
              <AssignmentCard key={`${assignment.name}-${index}`} assignment={assignment} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
