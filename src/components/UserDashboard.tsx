'use client'

import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useEffect, useState, useCallback } from 'react'
import { ZapIcon, GraduationCapIcon, GitCommitIcon, BarChart3Icon, CoinsIcon } from 'lucide-react'
import { UserDashboardData, MOCK_DASHBOARD_DATA } from '@/types/dashboard'

interface UserDashboardProps {
  data?: UserDashboardData
}

interface DashboardApiResponse {
  data?: UserDashboardData
  error?: string
  authenticated: boolean
}

function useDashboardData(initialData?: UserDashboardData) {
  const { data: session, status } = useSession()
  const [dashboardData, setDashboardData] = useState<UserDashboardData | null>(initialData || null)
  const [isLoading, setIsLoading] = useState(!initialData)
  const [error, setError] = useState<string | null>(null)

  const fetchDashboardData = useCallback(async () => {
    if (status !== 'authenticated' || !session) {
      return
    }

    try {
      setIsLoading(true)
      setError(null)
      
      const response = await fetch('/api/dashboard')
      const result: DashboardApiResponse = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to fetch dashboard data')
      }

      if (result.data) {
        setDashboardData(result.data)
      } else {
        setDashboardData(MOCK_DASHBOARD_DATA)
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err)
      setError(err instanceof Error ? err.message : 'Unknown error')
      setDashboardData(MOCK_DASHBOARD_DATA)
    } finally {
      setIsLoading(false)
    }
  }, [session, status])

  useEffect(() => {
    if (initialData) {
      setDashboardData(initialData)
      setIsLoading(false)
      return
    }

    fetchDashboardData()
  }, [initialData, fetchDashboardData])

  return { dashboardData, isLoading, error, isAuthenticated: status === 'authenticated' && !!session }
}

function DashboardSkeleton() {
  return (
    <section className="container mx-auto px-6 py-8">
      <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-8 shadow-sm">
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded w-64 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-96 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-white rounded-xl p-6 h-32"></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function DashboardError({ error }: { error: string | null }) {
  return (
    <section className="container mx-auto px-6 py-8">
      <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-8 shadow-sm">
        <div className="text-center text-gray-500">
          {error ? `Error: ${error}` : 'No dashboard data available'}
        </div>
      </div>
    </section>
  )
}

interface StatCardProps {
  icon: React.ReactNode
  label: string
  value: number
  subtitle: string
}

function StatCard({ icon, label, value, subtitle }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 text-gray-600 mb-2">
        {icon}
        <span className="font-medium">{label}</span>
      </div>
      <div className="text-4xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-sm text-gray-500">{subtitle}</div>
    </div>
  )
}

interface PointsCardProps {
  icon: React.ReactNode
  label: string
  value: number
  buttonText: string
  buttonUrl: string
}

function PointsCard({ icon, label, value, buttonText, buttonUrl }: PointsCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 text-gray-600 mb-2">
        {icon}
        <span className="font-medium">{label}</span>
      </div>
      <div className="text-4xl font-bold text-gray-900 mb-3">{value}</div>
      <Link
        href={buttonUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center w-full px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg hover:bg-orange-600 transition-colors"
      >
        {buttonText}
      </Link>
    </div>
  )
}

interface ProgressRingProps {
  percentage: number
  nextLevel: string | null
}

function ProgressRing({ percentage, nextLevel }: ProgressRingProps) {
  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="relative w-28 h-28">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="8"
        />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="#f97316"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-gray-900">{percentage}%</span>
        {nextLevel && (
          <span className="text-xs text-gray-500">a {nextLevel}</span>
        )}
      </div>
    </div>
  )
}

interface ActivityHeatmapProps {
  data: { date: string; level: 0 | 1 | 2 | 3 | 4 }[]
}

function ActivityHeatmap({ data }: ActivityHeatmapProps) {
  const t = useTranslations('dashboard')
  
  const levelColors = {
    0: 'bg-gray-300',
    1: 'bg-orange-100',
    2: 'bg-orange-300',
    3: 'bg-orange-500',
    4: 'bg-orange-700'
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <div className="text-sm text-gray-600 font-medium">{t('last30Days')}</div>
      <div className="flex gap-1">
        {data.map((day, index) => (
          <div
            key={index}
            className={`w-4 h-4 rounded-sm ${levelColors[day.level]}`}
            title={`${day.date}: ${day.level} commits`}
          />
        ))}
      </div>
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <span>{t('less')}</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={`w-3 h-3 rounded-sm ${levelColors[level as 0 | 1 | 2 | 3 | 4]}`}
            />
          ))}
        </div>
        <span>{t('more')}</span>
      </div>
    </div>
  )
}

export default function UserDashboard({ data }: UserDashboardProps) {
  const { data: session } = useSession()
  const t = useTranslations('dashboard')
  const { dashboardData, isLoading, error, isAuthenticated } = useDashboardData(data)

  if (isLoading) {
    return <DashboardSkeleton />
  }

  if (!isAuthenticated) {
    return null
  }

  if (!dashboardData) {
    return <DashboardError error={error} />
  }

  const displayName = session?.user?.name || dashboardData.userName

  return (
    <section className="container mx-auto px-6 py-8">
      <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-8">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">
              {t('welcome', { name: displayName })}
            </h2>
            <p className="text-gray-600">{t('subtitle')}</p>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-4xl font-bold text-orange-500">
                {dashboardData.streak.currentStreak}
              </div>
              <div className="text-sm text-gray-600">{t('daysWithCommits')}</div>
              {dashboardData.streak.isNewRecord && (
                <div className="text-xs text-orange-500 font-medium">{t('newRecord')}</div>
              )}
            </div>
            <ProgressRing 
              percentage={dashboardData.levelProgress.progressPercentage} 
              nextLevel={dashboardData.levelProgress.nextLevel}
            />
          </div>
        </div>

        <div className="mb-8">
          <ActivityHeatmap data={dashboardData.activityHeatmap} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard
            icon={<ZapIcon className="w-5 h-5 text-yellow-500" />}
            label={t('challenges')}
            value={dashboardData.stats.challengesCompleted}
            subtitle={t('completed')}
          />
          <StatCard
            icon={<GraduationCapIcon className="w-5 h-5 text-gray-600" />}
            label={t('courses')}
            value={dashboardData.stats.coursesCompleted}
            subtitle={t('completed')}
          />
          <StatCard
            icon={<GitCommitIcon className="w-5 h-5 text-green-500" />}
            label={t('commits')}
            value={dashboardData.stats.totalCommits}
            subtitle={t('total')}
          />
          <StatCard
            icon={<BarChart3Icon className="w-5 h-5 text-blue-500" />}
            label={t('avgCommits')}
            value={dashboardData.stats.averageCommitsPerChallenge}
            subtitle={t('perChallenge')}
          />
          <PointsCard
            icon={<CoinsIcon className="w-5 h-5 text-orange-500" />}
            label={t('points')}
            value={dashboardData.stats.accumulatedPoints}
            buttonText={t('claimSats')}
            buttonUrl="https://belewa.netlify.app/welcome"
          />
        </div>
      </div>
    </section>
  )
}
