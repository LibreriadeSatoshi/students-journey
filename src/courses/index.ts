import { Course } from '@/types/course'

export const allCourses: Course[] = [
  {
    metadata: {
      id: 'guardians-op-codes',
      title: 'Guardians of the OP_CODEs, Your Path to Bitcoin Script Mastery',
      description: 'Master Bitcoin Script by learning the fundamental OP_CODEs that power Bitcoin transactions. Become a guardian of Bitcoin\'s scripting language.',
      level: 'intermediate',
      category: 'bitcoin-scripting',
      duration: '6 weeks',
      format: 'cohort',
      instructor: 'Bitcoin Script Experts',
      prerequisites: ['bitcoin-basics'],
      tags: ['bitcoin-script', 'op-codes', 'scripting', 'transactions']
    },
    learningOutcomes: [
      'Understand all Bitcoin Script OP_CODEs',
      'Write custom Bitcoin scripts',
      'Analyze and debug Bitcoin transactions',
      'Create advanced locking scripts'
    ]
  },
  {
    metadata: {
      id: 'lightning-builders-ninja',
      title: 'Lightning Builders 4 Ninja Devs',
      description: 'Advanced Lightning Network development course for ninja developers. Build production-ready Lightning applications.',
      level: 'ninja',
      category: 'lightning-network',
      duration: '8 weeks',
      format: 'cohort',
      instructor: 'Lightning Network Core Contributors',
      prerequisites: ['lightning-basics', 'bitcoin-scripting'],
      tags: ['lightning', 'advanced', 'ninja', 'development']
    },
    learningOutcomes: [
      'Build Lightning Network applications',
      'Implement custom Lightning protocols',
      'Optimize Lightning node performance',
      'Deploy production Lightning infrastructure'
    ]
  },
  {
    metadata: {
      id: 'lightning-protocol-advance',
      title: 'Lightning Protocol Advance',
      description: 'Deep dive into advanced Lightning Network protocols, including HTLCs, channel management, and routing algorithms.',
      level: 'advanced',
      category: 'lightning-network',
      duration: '6 weeks',
      format: 'self-paced',
      prerequisites: ['lightning-basics'],
      tags: ['lightning', 'protocol', 'htlc', 'routing']
    },
    learningOutcomes: [
      'Master HTLC mechanics',
      'Understand channel state management',
      'Implement routing algorithms',
      'Optimize payment paths'
    ]
  },
  {
    metadata: {
      id: 'lightning-protocols-unlocked-1',
      title: 'Lightning Protocols Unlocked: Channels, Gossip & PathFinding (I)',
      description: 'First part of the comprehensive Lightning Protocols series. Learn about channel mechanics, gossip protocol, and pathfinding algorithms.',
      level: 'intermediate',
      category: 'lightning-network',
      duration: '5 weeks',
      format: 'cohort',
      instructor: 'Lightning Protocol Specialists',
      prerequisites: ['bitcoin-basics', 'lightning-basics'],
      tags: ['lightning', 'channels', 'gossip', 'pathfinding', 'protocol']
    },
    learningOutcomes: [
      'Understand Lightning channel lifecycle',
      'Master gossip protocol mechanics',
      'Implement pathfinding algorithms',
      'Optimize network topology'
    ]
  },
  {
    metadata: {
      id: 'bitcoin-core-contributor-path',
      title: 'Onboarding Bitcoin Core: The Contributor\'s Path (Ninja)',
      description: 'Elite course for developers aspiring to contribute to Bitcoin Core. Learn the codebase, development practices, and contribution workflow.',
      level: 'ninja',
      category: 'bitcoin-core',
      duration: '10 weeks',
      format: 'cohort',
      instructor: 'Bitcoin Core Contributors',
      prerequisites: ['bitcoin-scripting', 'advanced-programming'],
      tags: ['bitcoin-core', 'ninja', 'contribution', 'open-source']
    },
    learningOutcomes: [
      'Navigate Bitcoin Core codebase',
      'Understand consensus rules',
      'Submit quality pull requests',
      'Participate in Bitcoin Core development'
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
