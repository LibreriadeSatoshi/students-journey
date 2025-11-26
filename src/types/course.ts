export interface CourseMetadata {
  id: string
  title: string
  description: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'ninja'
  category: 'bitcoin-scripting' | 'lightning-network' | 'bitcoin-core' | 'protocol' | 'nostr' | 'bitcoin-basics'
  duration: string // e.g., "4 weeks", "6 weeks"
  format: 'self-paced' | 'cohort' | 'hybrid'
  startDate?: string
  endDate?: string
  instructor?: string
  program?: string // e.g., "Bitcoin 4 Everyone", "Bitcoin Master"
  prerequisites?: string[]
  tags?: string[]
  enrollmentUrl?: string
}

export interface Course {
  metadata: CourseMetadata
  syllabus?: string[]
  learningOutcomes?: string[]
  enrollmentUrl?: string
}

export interface UserCourseProgress {
  userId: string
  courseId: string
  status: 'not-enrolled' | 'enrolled' | 'in-progress' | 'completed'
  enrolledAt?: Date
  completedAt?: Date
  progress?: number // 0-100
}
