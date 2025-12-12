'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { Assignment } from '@/types/assignment'
import { ClipboardListIcon, CrownIcon, Loader2Icon } from 'lucide-react'
import clsx from 'clsx'

interface SupabaseQueryDebug {
  table: string
  select: string
  filters: Record<string, unknown>
  orderBy: { column: string; ascending: boolean }
  rowsReturned: number
  durationMs: number
  timestamp: string
  error: string | null
}

interface UserAssignmentsResponse {
  assignments: Assignment[]
  authenticated: boolean
  username?: string
  error?: string
  debug?: SupabaseQueryDebug
}

interface AssignmentCardProps {
  assignment: Assignment
}

function AssignmentCard({ assignment }: AssignmentCardProps) {
  const points = Number(assignment.points_awarded ?? 0)
  const hasPoints = !isNaN(points) && points > 0

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 hover:border-orange-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
        </div>
        {hasPoints && (
          <div className="flex items-center gap-1 bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
            <CrownIcon className="w-3 h-3" />
            {points} pts
          </div>
        )}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight line-clamp-2 min-h-[3.5rem]">
        {assignment.assignment_name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
      </h3>

      {/* Description placeholder */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed min-h-[4.5rem]">
        Desafío asignado desde GitHub Classroom
      </p>

      {/* Metadata */}
      <div className="flex items-center justify-between mb-3">
        <span className={clsx(
          'px-2 py-1 rounded-full text-xs font-medium border',
          hasPoints ? 'bg-green-100 text-green-800 border-green-200' : 'bg-yellow-100 text-yellow-800 border-yellow-200'
        )}>
          {hasPoints ? 'Completado' : 'Pendiente'}
        </span>
      </div>

      {/* Flex grow to maintain consistent card height */}
      <div className="flex-grow" />
    </div>
  )
}

export default function UserAssignmentsSection() {
  const { data: session, status } = useSession()
  const t = useTranslations()
  const [assignments, setAssignments] = useState<Assignment[]>([])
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
            {assignments.map((assignment) => (
              <AssignmentCard key={assignment.id} assignment={assignment} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
