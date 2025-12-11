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
