import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { supabaseAdmin } from '@/lib/supabase'
import { AssignmentAttemptStats } from '@/types/assignment'

interface GitHubUser {
  name?: string | null
  email?: string | null
  image?: string | null
  username?: string
  githubId?: string
}

export interface SupabaseQueryDebug {
  query: string
  filters: Record<string, unknown>
  rowsReturned: number
  durationMs: number
  timestamp: string
  error: string | null
}

export async function GET() {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json({
        assignments: [],
        authenticated: false,
        error: 'Supabase service role not configured',
        debug: {
          query: 'get_user_assignment_stats',
          filters: {},
          rowsReturned: 0,
          durationMs: 0,
          timestamp: new Date().toISOString(),
          error: 'Supabase service role not configured'
        } as SupabaseQueryDebug
      })
    }

    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({
        assignments: [],
        authenticated: false,
        debug: {
          query: 'get_user_assignment_stats',
          filters: {},
          rowsReturned: 0,
          durationMs: 0,
          timestamp: new Date().toISOString(),
          error: 'User not authenticated'
        } as SupabaseQueryDebug
      })
    }

    const githubUsername = (session.user as GitHubUser)?.username
    
    if (!githubUsername) {
      return NextResponse.json({
        assignments: [],
        authenticated: true,
        error: 'GitHub username not found in session',
        debug: {
          query: 'get_user_assignment_stats',
          filters: {},
          rowsReturned: 0,
          durationMs: 0,
          timestamp: new Date().toISOString(),
          error: 'GitHub username not found in session'
        } as SupabaseQueryDebug
      })
    }

    const startTime = Date.now()
    
    const { data, error } = await supabaseAdmin.rpc('get_user_assignment_stats', {
      p_github_username: githubUsername
    })
    
    const durationMs = Date.now() - startTime

    const debugInfo: SupabaseQueryDebug = {
      query: 'get_user_assignment_stats',
      filters: { github_username: githubUsername },
      rowsReturned: data?.length ?? 0,
      durationMs,
      timestamp: new Date().toISOString(),
      error: error?.message ?? null
    }

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({
        assignments: [],
        authenticated: true,
        error: 'Failed to fetch assignments',
        debug: debugInfo
      }, { status: 500 })
    }

    const assignments: AssignmentAttemptStats[] = data || []

    return NextResponse.json({
      assignments,
      authenticated: true,
      username: githubUsername,
      debug: debugInfo
    })
  } catch (error) {
    console.error('User assignments API error:', error)
    return NextResponse.json({
      assignments: [],
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error',
      debug: {
        query: 'get_user_assignment_stats',
        filters: {},
        rowsReturned: 0,
        durationMs: 0,
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error'
      } as SupabaseQueryDebug
    }, { status: 500 })
  }
}
