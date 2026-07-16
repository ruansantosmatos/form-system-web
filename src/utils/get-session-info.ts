'use server'
import { cookies } from 'next/headers'
import { GetSessionInfoResponse } from '../types'

export async function getSessionInfo(): Promise<GetSessionInfoResponse> {
  const cookieStore = await cookies()
  const access_token = cookieStore.get('access_token')?.value ?? null

  const refresh_token = cookieStore.get('refresh_token')?.value ?? null
  const session_id = Number(cookieStore.get('session_id')?.value) ?? null

  return { access_token, refresh_token, session_id }
}
