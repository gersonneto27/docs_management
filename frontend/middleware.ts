import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Public routes that don't require authentication
  const publicRoutes = ["/login", "/register", "/", "/api/auth/login", "/api/auth/register"]

  // Check if the current route is public
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next()
  }

  // Skip middleware for API routes - they handle their own auth
  if (pathname.startsWith("/api")) {
    return NextResponse.next()
  }

  // Check for JWT tokens in cookies (fallback for SSR)
  const accessToken = request.cookies.get("accessToken")?.value
  const authToken = request.cookies.get("auth_token")?.value
  
  // If no tokens in cookies, let the client-side handle it
  // This is necessary because JWT tokens are stored in localStorage
  // which is not accessible on the server side
  if (!accessToken && !authToken) {
    // For protected routes, let the AuthGuard component handle the redirect
    // This allows localStorage tokens to work properly
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|public).*)",
  ],
}
