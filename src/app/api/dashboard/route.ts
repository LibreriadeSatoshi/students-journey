import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { supabaseAdmin } from '@/lib/supabase'
import { UserDashboardData } from '@/types/dashboard'

interface GitHubUser {
  name?: string | null
  email?: string | null
  image?: string | null
  username?: string
  githubId?: string
}

interface StudentContentRow {
  id: number
  student_id: number
  content_id: number
  status: string
  points_earned: number
  github_repo_url: string | null
  started_at: string | null
  completed_at: string | null
  content: {
    id: number
    title: string
    content_type: string
    max_points: number
  }
}

interface RewardEventRow {
  id: number
  reward_id: number
  occurred_at: string
}

interface Student {
  id: number
  email: string
  github_username: string
}

async function getStudentByGithubUsername(githubUsername: string): Promise<Student | null> {
  if (!supabaseAdmin) return null

  const { data, error } = await supabaseAdmin
    .from('students')
    .select('id, email, github_username')
    .eq('github_username', githubUsername)
    .single()

  if (error || !data) {
    console.error('Error fetching student:', error)
    return null
  }

  return data
}

async function getStudentContent(studentId: number): Promise<StudentContentRow[]> {
  if (!supabaseAdmin) return []

  const { data, error } = await supabaseAdmin
    .from('student_content')
    .select(`
      id,
      student_id,
      content_id,
      status,
      points_earned,
      github_repo_url,
      started_at,
      completed_at,
      content:content_id (
        id,
        title,
        content_type,
        max_points
      )
    `)
    .eq('student_id', studentId)

  if (error) {
    console.error('Error fetching student content:', error)
    return []
  }

  const contentRows = (data || []) as unknown as StudentContentRow[]

  return contentRows
    .filter(sc => {
      if (Array.isArray(sc.content)) {
        return sc.content.length > 0
      }
      return sc.content != null
    })
    .map(sc => {
      if (Array.isArray(sc.content) && sc.content.length > 0) {
        return { ...sc, content: sc.content[0] }
      }
      return sc
    })
}

async function getRewardEvents(studentId: number): Promise<RewardEventRow[]> {
  if (!supabaseAdmin) return []

  const { data, error } = await supabaseAdmin
    .from('reward_events')
    .select('id, reward_id, occurred_at')
    .eq('student_id', studentId)

  if (error) {
    console.error('Error fetching reward events:', error)
    return []
  }

  return (data || []) as RewardEventRow[]
}

async function getSuccessfulPayments(studentId: number): Promise<Set<number>> {
  if (!supabaseAdmin) return new Set()

  const { data, error } = await supabaseAdmin
    .from('payments')
    .select('reward_event_id, status')
    .eq('student_id', studentId)
    .in('status', ['complete', 'settled'])

  if (error) {
    console.error('Error fetching payments:', error)
    return new Set()
  }

  return new Set((data || []).map(p => p.reward_event_id))
}

async function getClaimableRewardsAmount(
  claimableRewardEvents: RewardEventRow[]
): Promise<number> {
  if (!supabaseAdmin || claimableRewardEvents.length === 0) return 0

  const rewardIds = claimableRewardEvents.map(re => re.reward_id)

  const { data, error } = await supabaseAdmin
    .from('rewards')
    .select('id, amount_sats')
    .in('id', rewardIds)

  if (error) {
    console.error('Error fetching rewards:', error)
    return 0
  }

  const rewardMap = new Map((data || []).map(r => [r.id, r.amount_sats]))

  return claimableRewardEvents.reduce((sum, event) => {
    return sum + (rewardMap.get(event.reward_id) || 0)
  }, 0)
}

function calculateContentStats(contentRows: StudentContentRow[]) {
  const challengesCompleted = contentRows.filter(
    sc => sc.content?.content_type === 'challenge' && sc.status === 'completed'
  ).length

  const coursesCompleted = contentRows.filter(
    sc => sc.content?.content_type === 'course' && sc.status === 'completed'
  ).length

  return { challengesCompleted, coursesCompleted }
}

function calculateCommitStats(challengesCompleted: number) {
  // TODO: Get actual commit count from GitHub API or store in database
  const totalCommits = challengesCompleted * 8 // Rough estimate
  const averageCommitsPerChallenge = challengesCompleted > 0
    ? Math.round(totalCommits / challengesCompleted)
    : 0

  return { totalCommits, averageCommitsPerChallenge }
}

function calculateStreak(challengesCompleted: number) {
  // TODO: Get actual commit dates from GitHub API or store in database
  const currentStreak = Math.min(challengesCompleted, 15) // Placeholder
  const isNewRecord = currentStreak >= 15 // Placeholder

  return { currentStreak, isNewRecord }
}

function calculateLevelProgress(accumulatedPoints: number) {
  let currentLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' = 'Beginner'
  let nextLevel: 'Intermediate' | 'Advanced' | 'Expert' | null = 'Intermediate'
  let progressPercentage = 0

  if (accumulatedPoints >= 2000) {
    currentLevel = 'Expert'
    nextLevel = null
    progressPercentage = 100
  } else if (accumulatedPoints >= 1000) {
    currentLevel = 'Advanced'
    nextLevel = 'Expert'
    progressPercentage = ((accumulatedPoints - 1000) / 1000) * 100
  } else if (accumulatedPoints >= 500) {
    currentLevel = 'Intermediate'
    nextLevel = 'Advanced'
    progressPercentage = ((accumulatedPoints - 500) / 500) * 100
  } else {
    currentLevel = 'Beginner'
    nextLevel = 'Intermediate'
    progressPercentage = (accumulatedPoints / 500) * 100
  }

  return {
    currentLevel,
    nextLevel,
    progressPercentage: Math.min(100, Math.max(0, progressPercentage))
  }
}

function generateActivityHeatmap(completedChallenges: number): Array<{ date: string; level: 0 | 1 | 2 | 3 | 4 }> {
  const days: Array<{ date: string; level: 0 | 1 | 2 | 3 | 4 }> = []
  const today = new Date()
  
  // TODO: Get actual commit activity from GitHub API or store in database
  const activityDays = Math.min(completedChallenges, 30)
  const activeIndices = new Set<number>()
  
  // Randomly select days with activity
  for (let i = 0; i < activityDays; i++) {
    const randomIndex = Math.floor(Math.random() * 30)
    activeIndices.add(randomIndex)
  }
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    let level: 0 | 1 | 2 | 3 | 4 = 0
    if (activeIndices.has(i)) {
      level = (Math.floor(Math.random() * 4) + 1) as 1 | 2 | 3 | 4
    }
    
    days.push({
      date: date.toISOString().split('T')[0],
      level
    })
  }
  
  return days
}

export async function GET() {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json({
        error: 'Supabase service role not configured',
        authenticated: false
      }, { status: 503 })
    }

    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({
        error: 'Authentication required',
        authenticated: false
      }, { status: 401 })
    }

    const githubUsername = (session.user as GitHubUser)?.username
    if (!githubUsername) {
      return NextResponse.json({
        error: 'GitHub username not found in session',
        authenticated: true
      }, { status: 400 })
    }

    const student = await getStudentByGithubUsername(githubUsername)
    if (!student) {
      return NextResponse.json({
        error: 'Student not found',
        authenticated: true
      }, { status: 404 })
    }

    const [contentRows, rewardEvents, successfulPaymentEventIds] = await Promise.all([
      getStudentContent(student.id),
      getRewardEvents(student.id),
      getSuccessfulPayments(student.id)
    ])

    const claimableRewardEvents = rewardEvents.filter(
      event => !successfulPaymentEventIds.has(event.id)
    )

    const accumulatedPoints = await getClaimableRewardsAmount(claimableRewardEvents)

    const { challengesCompleted, coursesCompleted } = calculateContentStats(contentRows)
    const { totalCommits, averageCommitsPerChallenge } = calculateCommitStats(challengesCompleted)
    const { currentStreak, isNewRecord } = calculateStreak(challengesCompleted)
    const levelProgress = calculateLevelProgress(accumulatedPoints)
    const activityHeatmap = generateActivityHeatmap(challengesCompleted)

    const dashboardData: UserDashboardData = {
      userName: session.user?.name || student.github_username || 'User',
      stats: {
        challengesCompleted,
        coursesCompleted,
        totalCommits,
        averageCommitsPerChallenge,
        accumulatedPoints
      },
      streak: {
        currentStreak,
        isNewRecord
      },
      levelProgress,
      activityHeatmap
    }

    return NextResponse.json({
      data: dashboardData,
      authenticated: true
    })
  } catch (error) {
    console.error('Dashboard API error:', error)
    return NextResponse.json({
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
