import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Assignment } from '@/types/assignment'

interface GitHubUser {
  name?: string | null
  email?: string | null
  image?: string | null
  username?: string
  githubId?: string
}

export interface SupabaseQueryDebug {
  table: string
  select: string
  filters: Record<string, unknown>
  orderBy: { column: string; ascending: boolean }
  rowsReturned: number
  durationMs: number
  timestamp: string
  error: string | null
}

export async function GET() {
  try {
    // Check if Supabase is configured
    if (!supabase) {
      return NextResponse.json({
        assignments: [],
        authenticated: false,
        error: 'Supabase not configured',
        debug: {
          table: 'zzz_assignments',
          select: 'id, id_old, github_username, assignment_name, points_awarded, updated_at',
          filters: {},
          orderBy: { column: 'updated_at', ascending: false },
          rowsReturned: 0,
          durationMs: 0,
          timestamp: new Date().toISOString(),
          error: 'Supabase not configured'
        } as SupabaseQueryDebug
      })
    }

    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({
        assignments: [],
        authenticated: false,
        debug: {
          table: 'zzz_assignments',
          select: 'id, id_old, github_username, assignment_name, points_awarded, updated_at',
          filters: {},
          orderBy: { column: 'updated_at', ascending: false },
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
          table: 'zzz_assignments',
          select: 'id, id_old, github_username, assignment_name, points_awarded, updated_at',
          filters: {},
          orderBy: { column: 'updated_at', ascending: false },
          rowsReturned: 0,
          durationMs: 0,
          timestamp: new Date().toISOString(),
          error: 'GitHub username not found in session'
        } as SupabaseQueryDebug
      })
    }

    const startTime = Date.now()
    const { data, error } = await supabase
      .from('zzz_assignments')
      .select('id, id_old, github_username, assignment_name, points_awarded, updated_at')
      .eq('github_username', githubUsername)
      .order('updated_at', { ascending: false })
    const durationMs = Date.now() - startTime

    const debugInfo: SupabaseQueryDebug = {
      table: 'zzz_assignments',
      select: 'id, id_old, github_username, assignment_name, points_awarded, updated_at',
      filters: { github_username: githubUsername },
      orderBy: { column: 'updated_at', ascending: false },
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

    const assignments: Assignment[] = data || []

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
        table: 'zzz_assignments',
        select: 'id, id_old, github_username, assignment_name, points_awarded, updated_at',
        filters: {},
        orderBy: { column: 'updated_at', ascending: false },
        rowsReturned: 0,
        durationMs: 0,
        timestamp: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error'
      } as SupabaseQueryDebug
    }, { status: 500 })
  }
}
