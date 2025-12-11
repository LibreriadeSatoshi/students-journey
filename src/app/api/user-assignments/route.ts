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

export async function GET() {
  try {
    // Check if Supabase is configured
    if (!supabase) {
      return NextResponse.json({
        assignments: [],
        authenticated: false,
        error: 'Supabase not configured'
      })
    }

    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({
        assignments: [],
        authenticated: false
      })
    }

    const githubUsername = (session.user as GitHubUser)?.username
    
    if (!githubUsername) {
      return NextResponse.json({
        assignments: [],
        authenticated: true,
        error: 'GitHub username not found in session'
      })
    }

    const { data, error } = await supabase
      .from('zzz_assignments')
      .select('id, id_old, github_username, assignment_name, points_awarded, updated_at')
      .eq('github_username', githubUsername)
      .order('updated_at', { ascending: false })

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({
        assignments: [],
        authenticated: true,
        error: 'Failed to fetch assignments'
      }, { status: 500 })
    }

    const assignments: Assignment[] = data || []

    return NextResponse.json({
      assignments,
      authenticated: true,
      username: githubUsername
    })
  } catch (error) {
    console.error('User assignments API error:', error)
    return NextResponse.json({
      assignments: [],
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
