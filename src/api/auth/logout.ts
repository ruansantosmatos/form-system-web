'use server'
import { cookies } from 'next/headers'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions } from '@/src/types'
import { deleteAllCookies } from '@/src/utils/delete-cookie-all'

type LogoutCookie = 'user' | 'session_id' | 'access_token' | 'refresh_token'

const LOGOUT_COOKIES: readonly LogoutCookie[] = ['user', 'session_id', 'access_token', 'refresh_token']

export async function logout(): Promise<ActionResult<void>> {
  try {
    const cookieStore = await cookies()
    const session_id = Number(cookieStore.get('session_id')?.value) || null

    if (!session_id) return { success: false, message: 'Sessão não encontrada.' }

    const path = '/auth/logout'
    const body = JSON.stringify({ session_id })
    const options: ApiCustomOptions = { method: 'POST', body }

    await httpClient<void>({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(error, {}, 'Falha ao encerrar a sessão.')
  } finally {
    await deleteAllCookies(LOGOUT_COOKIES)
  }
}
