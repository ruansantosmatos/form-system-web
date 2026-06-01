'use server'
import { cookies } from 'next/headers'
import type { SessionUser, SessionInfo } from '@/src/types'

export async function getUserFromCookies(): Promise<SessionUser | null> {
  const cookieStore = await cookies()

  const userRaw = cookieStore.get('user')?.value
  if (userRaw) return JSON.parse(userRaw) as SessionUser
  return null
}
