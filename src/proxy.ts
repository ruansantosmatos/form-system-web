import { BASE_URL } from './api/config'
import { RefreshTokenBody } from './types/api'
import { NextRequest, NextResponse } from 'next/server'
import { parseSetCookie } from './utils/parse-set-cookie'

// Rotas que usuários autenticados não devem acessar (redirecionam para /home)
const GUEST_ONLY_ROUTES = ['/login', '/register', '/forgot', '/reset']

// Rotas acessíveis por todos (autenticados ou não)
const OPEN_ROUTES = ['/form/respond', '/terms', '/privacy']

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isGuestOnly = GUEST_ONLY_ROUTES.some(route => pathname.startsWith(route))
  const isOpenRoute = OPEN_ROUTES.some(route => pathname.startsWith(route))
  const isPublicRoute = isGuestOnly || isOpenRoute

  const access_token = request.cookies.get('access_token')?.value
  const refresh_token = request.cookies.get('refresh_token')?.value
  const session_id = request.cookies.get('session_id')?.value

  const isAuthenticated = !!access_token

  if (isAuthenticated && isGuestOnly) return NextResponse.redirect(new URL('/home', request.url))

  if (isAuthenticated) return NextResponse.next()

  if (!refresh_token || !session_id) {
    if (isPublicRoute) return NextResponse.next()
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const body: RefreshTokenBody = {
    refresh_token,
    session_id: Number(session_id),
  }

  const optionsRefresh: RequestInit = {
    method: 'POST',
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
  }

  const refreshResponse = await fetch(`${BASE_URL}/auth/refresh`, optionsRefresh)

  if (!refreshResponse.ok) {
    if (isPublicRoute) return NextResponse.next()
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const response = isGuestOnly ? NextResponse.redirect(new URL('/home', request.url)) : NextResponse.next()

  for (const header of refreshResponse.headers.getSetCookie?.() ?? []) {
    const { name, value, ...options } = parseSetCookie(header)
    response.cookies.set(name, value, options)
  }

  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
