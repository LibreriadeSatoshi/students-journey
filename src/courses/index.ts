import { Course } from '@/types/course'

export const allCourses: Course[] = [
  {
    metadata: {
      id: 'philosophy-origins-privacy',
      title: 'Philosophy, Origins & Privacy tool kit',
      description: 'Based on a philosophical approach the student will learn the importance of protecting individual privacy and the origins of Bitcoin.',
      level: 'beginner',
      category: 'bitcoin-basics',
      duration: '52 weeks',
      format: 'self-paced',
      instructor: 'Ivan Fuentes',
      program: 'Bitcoin 4 Everyone',
      startDate: 'Tuesday, 25 November 2025',
      endDate: 'Wednesday, 25 November 2026',
      tags: ['philosophy', 'privacy', 'bitcoin-history', 'fundamentals'],
      enrollmentUrl: 'https://moodle.libreriadesatoshi.com/course/view.php?id=5'
    },
    learningOutcomes: [
      'Understand Bitcoin\'s philosophical foundations',
      'Learn about privacy tools and techniques',
      'Explore the origins and history of Bitcoin',
      'Master privacy-preserving practices'
    ]
  },
  {
    metadata: {
      id: 'nostr-what-how-why',
      title: 'Nostr, What, How, Why?',
      description: 'The course "Nostr, What, How, Why?" is a comprehensive introduction to the Nostr protocol, covering its purpose, functionality, and significance.',
      level: 'beginner',
      category: 'nostr',
      duration: '2 weeks',
      format: 'cohort',
      instructor: 'Expert Nostr',
      program: 'Bitcoin 4 Everyone',
      startDate: 'Sunday, 30 November 2025',
      endDate: 'Wednesday, 10 December 2025',
      tags: ['nostr', 'protocol', 'decentralization', 'social'],
      enrollmentUrl: 'https://moodle.libreriadesatoshi.com/course/view.php?id=4'
    },
    learningOutcomes: [
      'Understand the Nostr protocol fundamentals',
      'Learn how to use Nostr applications',
      'Explore decentralized social networks',
      'Build basic Nostr integrations'
    ]
  },
  {
    metadata: {
      id: 'bitcoin-script-specialists',
      title: 'Bitcoin Script Specialists',
      description: 'Bitcoin Script Specialists is an introduction to Bitcoin Script designed for Bitcoiners with advanced programming knowledge.',
      level: 'advanced',
      category: 'bitcoin-scripting',
      duration: '8 weeks',
      format: 'cohort',
      instructor: 'Bitcoin core contributor',
      program: 'Bitcoin Master',
      startDate: 'Tuesday, 18 November 2025',
      endDate: 'Saturday, 10 January 2026',
      tags: ['bitcoin-script', 'advanced', 'programming', 'transactions'],
      enrollmentUrl: 'https://moodle.libreriadesatoshi.com/course/view.php?id=3'
    },
    learningOutcomes: [
      'Master Bitcoin Script language',
      'Write complex locking and unlocking scripts',
      'Understand advanced Bitcoin transactions',
      'Implement custom script-based solutions'
    ]
  },
  {
    metadata: {
      id: 'bitcoin-core-principles',
      title: 'Bitcoin Core Principles (English Version)',
      description: 'This course delves into the fundamental design principles and philosophical underpinnings of Bitcoin Core.',
      level: 'advanced',
      category: 'bitcoin-core',
      duration: '52 weeks',
      format: 'self-paced',
      instructor: 'Federico Zupicich',
      program: 'Bitcoin Master',
      startDate: 'Thursday, 13 November 2025',
      endDate: 'Friday, 13 November 2026',
      tags: ['bitcoin-core', 'principles', 'philosophy', 'design'],
      enrollmentUrl: 'https://moodle.libreriadesatoshi.com/course/view.php?id=2'
    },
    learningOutcomes: [
      'Understand Bitcoin Core design principles',
      'Learn fundamental philosophical concepts',
      'Master Bitcoin Core architecture',
      'Deep dive into consensus mechanisms'
    ]
  },
  {
    metadata: {
      id: 'nostr-protocol-fundamentals',
      title: 'NOSTR Protocol: Decentralized Social Networks',
      description: 'Learn to build decentralized applications using the NOSTR protocol. From basic concepts to implementing relays, clients, and NIPs.',
      level: 'intermediate',
      category: 'nostr',
      duration: '5 weeks',
      format: 'self-paced',
      instructor: 'NOSTR Protocol Developers',
      prerequisites: ['bitcoin-basics'],
      tags: ['nostr', 'decentralized', 'social', 'protocol', 'nips']
    },
    learningOutcomes: [
      'Understand NOSTR protocol architecture',
      'Implement NOSTR clients and relays',
      'Work with NIPs (NOSTR Implementation Possibilities)',
      'Build decentralized social applications',
      'Integrate Lightning payments with NOSTR'
    ]
  }
]

export const courseCategories = Array.from(new Set(allCourses.map(c => c.metadata.category)))
export const courseLevels = Array.from(new Set(allCourses.map(c => c.metadata.level)))
export const courseFormats = Array.from(new Set(allCourses.map(c => c.metadata.format)))

export function getCourseById(id: string): Course | undefined {
  return allCourses.find(course => course.metadata.id === id)
}

export function getCoursesByCategory(category: string): Course[] {
  return allCourses.filter(course => course.metadata.category === category)
}

export function getCoursesByLevel(level: string): Course[] {
  return allCourses.filter(course => course.metadata.level === level)
}

export function getCoursesByFormat(format: string): Course[] {
  return allCourses.filter(course => course.metadata.format === format)
}

export function getCourseUrl(id: string): string {
  return allCourses.find(course => course.metadata.id === id)?.enrollmentUrl || ''
}