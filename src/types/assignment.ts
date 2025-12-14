export interface Assignment {
  id: string // uuid
  id_old: number | null // int8
  github_username: string // text
  assignment_name: string // text
  points_awarded: string | null // text (stored as string in DB)
  updated_at: string | null // timestamp
}

export interface AssignmentWithPoints extends Assignment {
  pointsNumber: number // parsed from points_awarded
}

export interface AssignmentAttemptStats {
  repo_url: string | null
  total_attempts: number
  successful_attempts: number
  failed_attempts: number
  name: string
  points_available: number | null
  success_rate_percentage: number | null
}
