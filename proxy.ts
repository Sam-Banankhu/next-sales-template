// proxy.ts    ← root level, same place where middleware.ts used to live

import { NextRequest, NextResponse } from 'next/server'

/**
 * Global request proxy / guard
 * Main purposes in this project:
 *   1. Protect dashboard routes (require authentication)
 *   2. Optional: role-based access control (basic)
 *   3. Redirect unauthenticated users to login
 *   4. Optional: add security headers, logging, etc.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // ────────────────────────────────────────────────
  //  Public paths — no protection needed
  // ────────────────────────────────────────────────
  const publicPaths = [
    '/login',
    '/signup-admin',
    '/password-reset-request',
    '/password-reset-verify',
    '/password-reset-complete',
    '/api',               // all API proxy routes
    '/_next',             // Next.js internals
    '/static',            // static files
    '/favicon.ico',
  ]

  const isPublicPath = publicPaths.some(path =>
    pathname === path || pathname.startsWith(path + '/')
  )

  if (isPublicPath) {
    return NextResponse.next()
  }

  // ────────────────────────────────────────────────
  //  Protected paths — require authentication
  // ────────────────────────────────────────────────
  const protectedPrefixes = ['/dashboard', '/profile']

  const isProtectedPath = protectedPrefixes.some(prefix =>
    pathname.startsWith(prefix)
  )

  if (!isProtectedPath) {
    return NextResponse.next()
  }

  // Check for auth token (httpOnly cookie set by backend via proxy)
  const accessToken = request.cookies.get('access_token')?.value

  if (!accessToken) {
    // Not authenticated → redirect to login with callback URL
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('callbackUrl', encodeURIComponent(pathname))
    return NextResponse.redirect(loginUrl)
  }

  // ────────────────────────────────────────────────
  // Optional: Very basic role check (if token contains role)
  //           Better done in Route Handlers / Server Components
  // ────────────────────────────────────────────────
  // Example: decode JWT here if you want early rejection
  // (but most projects prefer doing this later for better DX)

  // ────────────────────────────────────────────────
  // Continue to the requested page
  // ────────────────────────────────────────────────
  const response = NextResponse.next()

  // Optional: Add security headers
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'"
  )

  return response
}

// ────────────────────────────────────────────────
// Matcher — which paths should this proxy run on
// ────────────────────────────────────────────────
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - /api (API routes)
     * - /_next/static (static files)
     * - /_next/image (image optimization files)
     * - favicon.ico
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
    // Also explicitly include protected paths if needed
    '/dashboard/:path*',
    '/profile/:path*',
  ],
}