'use client'

import { ChapterStory, StoryCharacter } from '@/types/challenge'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface StorySectionProps {
  story: ChapterStory
  phase: 'introduction' | 'context' | 'conclusion'
  challengeId?: string // Optional challengeId to load translated content
  onComplete?: () => void
}

export default function StorySection({ story, phase, challengeId, onComplete }: StorySectionProps) {
  const { data: session } = useSession()
  const t = useTranslations()
  const [currentSection, setCurrentSection] = useState<'introduction' | 'context' | 'objective' | 'conclusion'>(phase)
  const [isExpanded, setIsExpanded] = useState(false)

  // Check if translations exist for this challenge
  const hasTranslations = challengeId && t.has(`challengeContent.${challengeId}.story.chapterTitle`)

  // Replace GitHub username placeholder with actual username
  const replaceGitHubUsername = (text: string): string => {
    const githubUsername = session?.user?.name || t('story.defaultParticipant')
    return text.replace(/\{\{GITHUB_USERNAME\}\}/g, githubUsername)
  }

  const getContent = () => {
    let content = ''

    if (hasTranslations) {
      // Use translations if available
      switch (currentSection) {
        case 'introduction':
          content = t(`challengeContent.${challengeId}.story.introduction`)
          break
        case 'context':
          content = t(`challengeContent.${challengeId}.story.context`)
          break
        case 'objective':
          content = t(`challengeContent.${challengeId}.story.objective`)
          break
        case 'conclusion':
          content = t(`challengeContent.${challengeId}.story.conclusion`)
          break
        default:
          content = t(`challengeContent.${challengeId}.story.introduction`)
          break
      }
    } else {
      // Fallback to story object
      switch (currentSection) {
        case 'introduction':
          content = story.introduction
          break
        case 'context':
          content = story.context
          break
        case 'objective':
          content = story.objective
          break
        case 'conclusion':
          content = story.conclusion
          break
        default:
          content = story.introduction
          break
      }
    }

    return replaceGitHubUsername(content)
  }

  const getTitle = () => {
    const chapterTitle = hasTranslations
      ? t(`challengeContent.${challengeId}.story.chapterTitle`)
      : story.chapterTitle

    switch (currentSection) {
      case 'introduction':
        return `${t('story.chapter')}: ${chapterTitle}`
      case 'context':
        return t('story.context')
      case 'objective':
        return t('story.mission')
      case 'conclusion':
        return t('story.missionCompleted')
      default:
        return chapterTitle
    }
  }

  const getCharacterDisplay = (character: StoryCharacter, index?: number) => {
    let displayName = character.name
    let displayRole = character.role
    let displayDescription = character.description

    // Use translations if available
    if (hasTranslations && index !== undefined) {
      const translatedChars = t.raw(`challengeContent.${challengeId}.story.characters`) as Array<{
        name: string
        role: string
        description: string
      }> | undefined
      if (translatedChars && translatedChars[index]) {
        displayName = translatedChars[index].name
        displayRole = translatedChars[index].role
        displayDescription = translatedChars[index].description
      }
    }

    displayName = replaceGitHubUsername(displayName)
    displayRole = replaceGitHubUsername(displayRole)
    displayDescription = displayDescription ? replaceGitHubUsername(displayDescription) : undefined
    
    return (
      <div key={character.name} className="flex items-center space-x-3 mb-2">
        {character.avatar && (
          <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
            <span className="text-orange-600 font-bold text-sm">
              {displayName.charAt(0)}
            </span>
          </div>
        )}
        <div>
          <span className="font-semibold text-orange-600">{displayName}</span>
          {/* <span className="text-gray-600 text-sm ml-2">({displayRole})</span> */}
          {displayDescription && (
            <p className="text-xs text-gray-500 mt-1">{displayDescription}</p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-lg shadow-sm mb-6 overflow-hidden">
      <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-orange-100/50 transition-colors" 
           onClick={() => setIsExpanded(!isExpanded)}>
        <h3 className="text-lg font-bold text-gray-800 flex items-center">
          <span className="mr-2">📖</span>
          {getTitle()}
        </h3>
        <div className="flex items-center space-x-2">
          {!isExpanded && (
            <span className="text-xs text-orange-600 bg-orange-200 px-2 py-1 rounded-full">
              {t('story.clickToSeeStory')}
            </span>
          )}
          <button className="text-orange-600 hover:text-orange-800 transition-colors">
            {isExpanded ? '▼' : '▶'}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-4 space-y-4 bg-white/50">
          {story.characters && story.characters.length > 0 && (
            <div className="bg-white rounded-lg p-4 border border-orange-100 shadow-sm">
              <h4 className="font-semibold text-gray-700 mb-3 flex items-center">
                <span className="mr-2">👥</span>
                {t('story.characters')}:
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {story.characters.map((char, index) => getCharacterDisplay(char, index))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg p-4 border border-orange-100 shadow-sm">
            <div className="prose prose-sm max-w-none prose-gray prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={{
                  p: ({ children }) => <p className="mb-3 text-gray-700 leading-relaxed">{children}</p>,
                  strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
                  ul: ({ children }) => <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">{children}</ul>,
                  li: ({ children }) => <li className="text-gray-700">{children}</li>
                }}
              >
                {getContent()}
              </ReactMarkdown>
            </div>
          </div>

          {story.narrator && (
            <div className="text-right">
              <span className="text-sm text-gray-500 italic">
                {t('story.narratedBy')} {hasTranslations && challengeId ? t(`challengeContent.${challengeId}.story.narrator`) : story.narrator}
              </span>
            </div>
          )}

          {phase === 'introduction' && (
            <div className="flex space-x-2 pt-2">
              <button
                onClick={() => setCurrentSection('context')}
                className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 transition-colors text-sm"
              >
                {t('story.viewContext')}
              </button>
              <button
                onClick={() => setCurrentSection('objective')}
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors text-sm"
              >
                {t('story.viewMission')}
              </button>
            </div>
          )}

          {onComplete && phase === 'conclusion' && (
            <button
              onClick={onComplete}
              className="w-full bg-green-500 text-white py-3 rounded-md hover:bg-green-600 transition-colors font-semibold"
            >
              {t('story.continueNextChapter')}
            </button>
          )}
        </div>
      )}
    </div>
  )
}