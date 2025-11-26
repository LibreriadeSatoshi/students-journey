import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // Let next-intl handle locale detection through request.ts
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)', '/']
}
