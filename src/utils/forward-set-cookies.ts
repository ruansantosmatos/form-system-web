import { cookies } from 'next/headers'
import { parseSetCookie } from './parse-set-cookie'

type CookieStore = Awaited<ReturnType<typeof cookies>>

export function forwardSetCookies(response: Response, cookieStore: CookieStore) {
  for (const header of response.headers.getSetCookie?.() ?? []) {
    cookieStore.set(parseSetCookie(header))
  }
}
