import { NextRequest, NextResponse } from 'next/server'

export function middleware(_request: NextRequest) {
  // Let next-intl handle locale detection through request.ts
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)', '/']
}
