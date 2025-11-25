export interface CourseMetadata {
  id: string
  title: string
  description: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'ninja'
  category: 'bitcoin-scripting' | 'lightning-network' | 'bitcoin-core' | 'protocol' | 'nostr'
  duration: string // e.g., "4 weeks", "6 weeks"
  format: 'self-paced' | 'cohort' | 'hybrid'
  startDate?: string
  instructor?: string
  prerequisites?: string[]
  tags?: string[]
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
