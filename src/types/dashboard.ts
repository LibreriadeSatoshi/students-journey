export interface UserStats {
  challengesCompleted: number
  coursesCompleted: number
  totalCommits: number
  averageCommitsPerChallenge: number
  accumulatedPoints: number
}

export interface CommitStreak {
  currentStreak: number
  isNewRecord: boolean
}

export interface LevelProgress {
  currentLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  nextLevel: 'Intermediate' | 'Advanced' | 'Expert' | null
  progressPercentage: number
}

export interface ActivityDay {
  date: string
  level: 0 | 1 | 2 | 3 | 4
}

export interface UserDashboardData {
  userName: string
  stats: UserStats
  streak: CommitStreak
  levelProgress: LevelProgress
  activityHeatmap: ActivityDay[]
}

export const MOCK_DASHBOARD_DATA: UserDashboardData = {
  userName: 'Ivan Fuentes',
  stats: {
    challengesCompleted: 12,
    coursesCompleted: 3,
    totalCommits: 96,
    averageCommitsPerChallenge: 8,
    accumulatedPoints: 1250
  },
  streak: {
    currentStreak: 15,
    isNewRecord: true
  },
  levelProgress: {
    currentLevel: 'Intermediate',
    nextLevel: 'Expert',
    progressPercentage: 45
  },
  activityHeatmap: generateMockActivityData()
}

function generateMockActivityData(): ActivityDay[] {
  const days: ActivityDay[] = []
  const today = new Date()
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    let level: 0 | 1 | 2 | 3 | 4
    if (i > 20) {
      level = Math.random() > 0.3 ? (Math.floor(Math.random() * 3) as 0 | 1 | 2) : 0
    } else if (i > 10) {
      level = Math.random() > 0.2 ? (Math.floor(Math.random() * 4) + 1 as 1 | 2 | 3 | 4) : 0
    } else {
      level = Math.random() > 0.1 ? (Math.floor(Math.random() * 3) + 2 as 2 | 3 | 4) : 1
    }
    
    days.push({
      date: date.toISOString().split('T')[0],
      level
    })
  }
  
  return days
}
