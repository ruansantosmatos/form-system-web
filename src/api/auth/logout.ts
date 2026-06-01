'use server'
import { cookies } from 'next/headers'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions } from '@/src/types'
import { deleteAllCookies } from '@/src/utils/delete-cookie-all'

type LogoutCookie = 'user' | 'session_id' | 'access_token' | 'refresh_token' 

const LOGOUT_COOKIES: readonly LogoutCookie[] = ['user', 'session_id', 'access_token', 'refresh_token']

export async function logout(): Promise<void> {
  try {
    const cookieStore = await cookies()
    const session_id = Number(cookieStore.get('session_id')?.value) || null

    if (!session_id) throw new Error('Sessão não encontrada.')

    const path = '/auth/logout'
    const body = JSON.stringify({ session_id })
    const options: ApiCustomOptions = { method: 'POST', body }

    await httpClient<void>({ path, options })
  } catch (error) {
    if (error instanceof ApiRequestError) throw new Error('Falha ao encerrar a sessão.')
    throw error
  } finally {
    await deleteAllCookies(LOGOUT_COOKIES)
  }
}
