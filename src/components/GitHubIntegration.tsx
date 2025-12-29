'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ExternalLinkIcon, GitBranchIcon, BookOpenIcon, LoaderIcon, CheckCircleIcon, XCircleIcon, ClockIcon, PlayCircleIcon, ChevronDownIcon, ChevronUpIcon, AlertTriangleIcon } from 'lucide-react'

interface TestFailure {
  jobName: string
  jobId: number
  logs: string
  htmlUrl: string
}

interface WorkflowRunResult {
  id: number
  status: string
  conclusion: string | null
  created_at: string
  html_url: string
  passed: boolean
  score?: number
  failures?: TestFailure[]
}

interface AutogradingResult {
  hasWorkflows: boolean
  lastRun?: WorkflowRunResult
  allRuns?: WorkflowRunResult[]
  totalRuns: number
}

interface RepositoryInfo {
  name: string
  full_name: string
  description: string | null
  [key: string]: unknown
}

interface GitHubData {
  success: boolean
  user?: {
    name: string
    githubUsername: string
    githubId: string
  }
  templateRepository?: {
    url: string
    info: RepositoryInfo | null
    hasAccess: boolean
  }
  content?: {
    readme: string
    htmlUrl: string
    lastModified?: string
  }
  classroom?: {
    assignmentSlug: string
    inviteLink: string
  }
  studentRepository?: {
    exists: boolean
    url: string
    hasAccess: boolean
  }
  autograding?: AutogradingResult | null
  error?: string
}

interface GitHubIntegrationProps {
  templateRepository: string
  assignmentSlug: string
  fallbackContent?: string
  challenge?: unknown
}

export default function GitHubIntegration({
  templateRepository,
  assignmentSlug,
  fallbackContent
}: GitHubIntegrationProps) {
  const { data: session } = useSession()
  const t = useTranslations()
  const [githubData, setGithubData] = useState<GitHubData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [validatingRepository, setValidatingRepository] = useState(false)
  const [expandedLogs, setExpandedLogs] = useState<Record<number, boolean>>({})
  const [showAllRuns, setShowAllRuns] = useState(false)

  // Toggle log expansion
  const toggleLogExpansion = (jobId: number) => {
    setExpandedLogs(prev => ({
      ...prev,
      [jobId]: !prev[jobId]
    }))
  }

  // Clean and format logs for display
  const formatLogs = (logs: string): string => {
    return logs
      .split('\n')
      .filter(line => {
        // Filter out timestamp prefixes and irrelevant lines
        const cleanLine = line.replace(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z\s/, '')
        return cleanLine.trim() && 
               !cleanLine.startsWith('##[') && 
               !cleanLine.includes('runner.os') &&
               !cleanLine.includes('shell: /usr/bin/bash')
      })
      .map(line => line.replace(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z\s/, ''))
      .join('\n')
      .trim()
  }

  // Extract relevant error information from logs
  const extractErrorSummary = (logs: string): string => {
    const lines = logs.split('\n')
    const errorLines = []

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      if (line.includes('FAILED') ||
          line.includes('Error') ||
          line.includes('Expected') ||
          line.includes('AssertionError') ||
          line.toLowerCase().includes('test') && line.toLowerCase().includes('fail')) {
        errorLines.push(line.trim())
        // Include next few lines for context
        for (let j = i + 1; j < Math.min(i + 3, lines.length); j++) {
          if (lines[j].trim() && !lines[j].includes('##[')) {
            errorLines.push(lines[j].trim())
          }
        }
        break
      }
    }

    return errorLines.length > 0 ? errorLines.join('\n') : 'No specific error details found'
  }

  // Render a single workflow run
  const renderWorkflowRun = (run: WorkflowRunResult, isLatest: boolean = false) => (
    <div key={run.id} className={`border rounded-lg p-4 ${isLatest ? 'border-blue-200 bg-blue-50' : 'border-gray-200'}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {run.passed ? (
            <CheckCircleIcon className="w-6 h-6 text-green-500" />
          ) : (
            <XCircleIcon className="w-6 h-6 text-red-500" />
          )}
          <div>
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              {run.passed ? t('github.testsPassed') : t('github.testsFailed')}
              {isLatest && (
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                  {t('github.latest')}
                </span>
              )}
            </h4>
            <p className="text-sm text-gray-600">
              {run.passed
                ? t('github.testsPassedDescription')
                : t('github.testsFailedDescription')
              }
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {run.score !== undefined && (
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                {run.score}%
              </div>
              <div className="text-sm text-gray-500">{t('github.score')}</div>
            </div>
          )}
          <a
            href={run.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1"
          >
            <ExternalLinkIcon className="w-4 h-4" />
            {t('github.githubLink')}
          </a>
        </div>
      </div>

      <div className="text-sm text-gray-500 mb-3">
        {t('github.runNumber')}{run.id} • {new Date(run.created_at).toLocaleString()}
      </div>

      {/* Show failure details if available */}
      {!run.passed && run.failures && run.failures.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-red-700">
            <AlertTriangleIcon className="w-4 h-4" />
            <span className="font-medium">{t('github.testFailures')} ({run.failures.length})</span>
          </div>

          {run.failures.map((failure) => (
            <div key={failure.jobId} className="border border-red-200 rounded-lg">
              <div
                className="flex items-center justify-between p-3 bg-red-50 cursor-pointer hover:bg-red-100 transition-colors"
                onClick={() => toggleLogExpansion(failure.jobId)}
              >
                <div className="flex items-center gap-2">
                  <XCircleIcon className="w-4 h-4 text-red-500" />
                  <span className="font-medium text-red-900">{failure.jobName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={failure.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-600 hover:text-red-800 text-sm flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLinkIcon className="w-3 h-3" />
                    {t('github.githubLink')}
                  </a>
                  {expandedLogs[failure.jobId] ? (
                    <ChevronUpIcon className="w-4 h-4 text-red-600" />
                  ) : (
                    <ChevronDownIcon className="w-4 h-4 text-red-600" />
                  )}
                </div>
              </div>

              {expandedLogs[failure.jobId] && (
                <div className="p-3 border-t border-red-200">
                  <div className="mb-3">
                    <h5 className="font-medium text-gray-900 mb-2">{t('github.errorSummary')}</h5>
                    <div className="bg-gray-100 p-3 rounded text-sm font-mono whitespace-pre-wrap text-gray-800">
                      {extractErrorSummary(failure.logs)}
                    </div>
                  </div>

                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-gray-900">
                      {t('github.viewFullLogs')}
                    </summary>
                    <div className="mt-2 bg-gray-900 text-gray-100 p-3 rounded text-xs font-mono whitespace-pre-wrap max-h-60 overflow-y-auto">
                      {formatLogs(failure.logs)}
                    </div>
                  </details>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )

  // Generate translated README content
  const getTranslatedReadme = () => {
    return `# ${t('github.readme.title')}

${t('github.readme.welcome')}

## ${t('github.readme.challengesTitle')}

1. ${t('github.readme.challenge1')}

2. ${t('github.readme.challenge2')}

3. ${t('github.readme.challenge3')}

## ${t('github.readme.recommendationsTitle')}

- ${t('github.readme.recommendation1')}
- ${t('github.readme.recommendation2')}
- ${t('github.readme.recommendation3')}
- ${t('github.readme.recommendation4')}

## ${t('github.readme.processTitle')}

${t('github.readme.processIntro')}

1. ${t('github.readme.processStep1')}

2. ${t('github.readme.processStep2')}

3. ${t('github.readme.processStep3')}

4. ${t('github.readme.processStep4')}

${t('github.readme.processConclusion')}`
  }

  // Smart routing using backend data - enhanced with server token validation
  const handleRepositoryAccess = (repositoryUrl: string) => {
    setValidatingRepository(true)
    
    // Short timeout to show validation state for better UX
    setTimeout(() => {
      try {
        // Use backend data to determine routing
        const hasRepository = githubData?.studentRepository?.exists
        const hasAccess = githubData?.studentRepository?.hasAccess
        
        console.log('Backend data check:', { 
          hasRepository, 
          hasAccess, 
          repositoryUrl,
          fullGithubData: githubData?.studentRepository
        })
        
        if (hasRepository && hasAccess) {
          // Repository exists and user has access - go directly
          console.log('Backend confirms repository access, redirecting to repo:', repositoryUrl)
          window.open(repositoryUrl, '_blank', 'noopener,noreferrer')
        } else {
          // Repository doesn't exist or no access - go to classroom
          console.log('Backend indicates no repository access, redirecting to classroom')
          const classroomUrl = githubData?.classroom?.inviteLink || 
            `https://classroom.github.com/a/${assignmentSlug}`
          window.open(classroomUrl, '_blank', 'noopener,noreferrer')
        }
      } catch (error) {
        // Fallback to classroom on any error
        console.error('🔥 Error during repository routing:', error)
        const classroomUrl = githubData?.classroom?.inviteLink || 
          `https://classroom.github.com/a/${assignmentSlug}`
        window.open(classroomUrl, '_blank', 'noopener,noreferrer')
      } finally {
        setValidatingRepository(false)
      }
    }, 300) // Short delay for UX
  }

  useEffect(() => {
    if (!session) return

    // Cache duration: 5 minutes
    const CACHE_DURATION = 5 * 60 * 1000
    const CACHE_KEY = `github-data-${templateRepository}-${assignmentSlug}`
    const CACHE_TIMESTAMP_KEY = `github-timestamp-${templateRepository}-${assignmentSlug}`

    const loadFromCache = () => {
      try {
        const cachedData = localStorage.getItem(CACHE_KEY)
        const cachedTimestamp = localStorage.getItem(CACHE_TIMESTAMP_KEY)
        
        if (cachedData && cachedTimestamp) {
          const timestamp = parseInt(cachedTimestamp, 10)
          const now = Date.now()
          
          if ((now - timestamp) < CACHE_DURATION) {
            const parsedData = JSON.parse(cachedData)
            setGithubData(parsedData)
            setLoading(false)
            setError(null)
            return true
          }
        }
      } catch (err) {
        console.warn('Error loading from cache:', err)
        // Clear corrupted cache
        localStorage.removeItem(CACHE_KEY)
        localStorage.removeItem(CACHE_TIMESTAMP_KEY)
      }
      return false
    }

    // Try to load from cache first
    if (loadFromCache()) {
      return
    }

    // If not loaded from cache, set loading to true
    setLoading(true)

    const fetchGitHubData = async () => {
      try {
        setLoading(true)
        const params = new URLSearchParams({
          templateRepo: templateRepository,
          assignmentSlug: assignmentSlug,
          assignmentBaseName: 'ejercicios-de-prueba'
        })
        
        const response = await fetch(`/api/github/challenge?${params}`)
        const data = await response.json()
        
        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch GitHub data')
        }
        
        // Cache the successful response
        const now = Date.now()
        localStorage.setItem(CACHE_KEY, JSON.stringify(data))
        localStorage.setItem(CACHE_TIMESTAMP_KEY, now.toString())
        
        setGithubData(data)
        setError(null)
      } catch (err) {
        console.error('Error fetching GitHub data:', err)
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchGitHubData()
  }, [session, templateRepository, assignmentSlug])

  if (!session) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <p className="text-yellow-800">{t('github.signInRequired')}</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 mb-6">
        <div className="flex items-center justify-center">
          <LoaderIcon className="w-6 h-6 animate-spin text-gray-400 mr-2" />
          <span className="text-gray-600">{t('github.loadingContent')}</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-4 mb-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 mb-2">
            <strong>{t('github.integrationError')}</strong> {error}
          </p>
          <p className="text-red-600 text-sm">
            {t('github.showingFallback')}
          </p>
        </div>

        {fallbackContent && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900">
              <BookOpenIcon className="w-5 h-5 text-blue-600" />
              {t('github.challengeInstructionsFallback')}
            </h3>
            <div className="prose prose-sm max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {fallbackContent}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6 mb-6">
      {/* Smart GitHub Integration */}
      {githubData?.classroom && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-green-900 mb-2 flex items-center gap-2">
                <GitBranchIcon className="w-5 h-5" />
                {githubData.studentRepository?.exists ? t('github.continueWorking') : t('github.startWorking')}
              </h3>
              <p className="text-green-700 mb-4">
                {githubData.studentRepository?.exists
                  ? t('github.repositoryExists')
                  : t('github.acceptAssignment')
                }
              </p>
            </div>
          </div>
          
          <button
            onClick={() => handleRepositoryAccess(
              githubData.studentRepository?.url ||
              `https://github.com/B4OS-Dev/ejercicios-de-prueba-${githubData.user?.githubUsername || 'unknown'}`
            )}
            disabled={validatingRepository}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
          >
            {validatingRepository ? (
              <LoaderIcon className="w-5 h-5 animate-spin" />
            ) : (
              <ExternalLinkIcon className="w-5 h-5" />
            )}
            {validatingRepository ? t('github.verifyingAccess') : t('github.goToRepository')}
          </button>
          
          <div className="mt-4 text-sm text-green-600">
            <p><strong>{t('github.templateRepository')}:</strong> {templateRepository}</p>
          </div>
        </div>
      )}

      {/* Autograding Results */}
      {githubData?.studentRepository?.exists && githubData?.autograding && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900">
            <PlayCircleIcon className="w-5 h-5 text-purple-600" />
            {t('github.testResults')}
          </h3>
          
          {githubData.autograding.hasWorkflows ? (
            <div className="space-y-4">
              {githubData.autograding.totalRuns <= 1 ? (
                <div className="border rounded-lg p-4 text-center">
                  <ClockIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">{t('github.readyForFirstCommit')}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {t('github.makeFirstCommit')}
                  </p>
                </div>
              ) : githubData.autograding.allRuns && githubData.autograding.allRuns.length > 0 ? (
                <div className="space-y-4">
                  {/* Show latest run */}
                  {githubData.autograding.lastRun && renderWorkflowRun(githubData.autograding.lastRun, true)}

                  {/* Show historical runs if there are more than one */}
                  {githubData.autograding.allRuns.length > 1 && (
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-gray-900">
                          {t('github.previousRuns')} ({githubData.autograding.allRuns.length - 1})
                        </h4>
                        <button
                          onClick={() => setShowAllRuns(!showAllRuns)}
                          className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
                        >
                          {showAllRuns ? (
                            <>
                              <ChevronUpIcon className="w-4 h-4" />
                              {t('github.hidePreviousRuns')}
                            </>
                          ) : (
                            <>
                              <ChevronDownIcon className="w-4 h-4" />
                              {t('github.showPreviousRuns')}
                            </>
                          )}
                        </button>
                      </div>

                      {showAllRuns && (
                        <div className="space-y-3">
                          {githubData.autograding.allRuns.slice(1).map((run) => renderWorkflowRun(run, false))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="border rounded-lg p-4 text-center">
                  <ClockIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">{t('github.noTestResults')}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {t('github.triggerAutograding')}
                  </p>
                </div>
              )}

              {githubData.autograding.totalRuns > 1 && (
                <div className="text-sm text-gray-500">
                  {t('github.totalTestRuns')} {githubData.autograding.totalRuns}
                </div>
              )}
            </div>
          ) : (
            <div className="border rounded-lg p-4 text-center">
              <PlayCircleIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">{t('github.noAutogradingWorkflows')}</p>
              <p className="text-sm text-gray-500 mt-1">
                {t('github.testsAvailableAfterCommit')}
              </p>
            </div>
          )}
        </div>
      )}

      {/* README Content from GitHub */}
      {githubData?.content && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <BookOpenIcon className="w-5 h-5 text-blue-500" />
              {t('github.challengeInstructionsFromGitHub')}
            </h3>
            <a
              href={githubData.content.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
              <ExternalLinkIcon className="w-4 h-4" />
              {t('github.viewOnGitHub')}
            </a>
          </div>
          
          <div className="prose prose-sm max-w-none prose-gray prose-headings:text-gray-900 prose-p:text-gray-800">
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ children }) => <p className="break-words text-gray-800 leading-relaxed mb-4">{children}</p>,
                h1: ({ children }) => <h1 className="text-2xl font-bold text-gray-900 mb-4">{children}</h1>,
                h2: ({ children }) => <h2 className="text-xl font-semibold text-gray-900 mb-3 mt-6">{children}</h2>,
                h3: ({ children }) => <h3 className="text-lg font-semibold text-gray-900 mb-2 mt-4">{children}</h3>,
                code: ({ children }) => <code className="break-words bg-gray-100 text-gray-900 px-1 py-0.5 rounded text-sm font-mono">{children}</code>,
                pre: ({ children }) => <pre className="break-words bg-gray-900 text-gray-100 p-4 rounded-lg whitespace-pre-wrap overflow-wrap-anywhere">{children}</pre>,
                ul: ({ children }) => <ul className="list-disc list-inside text-gray-800 space-y-1">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal list-inside text-gray-800 space-y-1">{children}</ol>,
                li: ({ children }) => <li className="text-gray-800">{children}</li>
              }}
            >
              {githubData.content.readme}
            </ReactMarkdown>
          </div>
          
          {githubData.content.lastModified && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                {t('github.lastUpdated')} {new Date(githubData.content.lastModified).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Hardcoded README Content */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2 text-gray-900">
            <BookOpenIcon className="w-5 h-5 text-blue-600" />
            {t('github.challengeInstructions')}
          </h3>
        </div>
        
        <div className="prose prose-sm max-w-none prose-gray prose-headings:text-gray-900 prose-p:text-gray-800">
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]}
            components={{
              p: ({ children }) => <p className="break-words text-gray-800 leading-relaxed mb-4">{children}</p>,
              h1: ({ children }) => <h1 className="text-2xl font-bold text-gray-900 mb-4">{children}</h1>,
              h2: ({ children }) => <h2 className="text-xl font-semibold text-gray-900 mb-3 mt-6">{children}</h2>,
              h3: ({ children }) => <h3 className="text-lg font-semibold text-gray-900 mb-2 mt-4">{children}</h3>,
              code: ({ children }) => <code className="break-words bg-gray-100 text-gray-900 px-1 py-0.5 rounded text-sm font-mono">{children}</code>,
              pre: ({ children }) => <pre className="break-words bg-gray-900 text-gray-100 p-4 rounded-lg whitespace-pre-wrap overflow-wrap-anywhere">{children}</pre>,
              ul: ({ children }) => <ul className="list-disc pl-6 text-gray-800 space-y-2 mb-4">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal pl-6 text-gray-800 space-y-2 mb-4">{children}</ol>,
              li: ({ children }) => <li className="text-gray-800 leading-relaxed">{children}</li>
            }}
          >
            {getTranslatedReadme()}
          </ReactMarkdown>
        </div>
      </div>

    </div>
  )
}