'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, SessionUser } from '@/src/types'

export async function getMe(): Promise<ActionResult<SessionUser>> {
  try {
    const path = '/auth/me'
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<SessionUser>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 401: 'Sessão expirada.' }, 'Falha ao buscar informações do usuário.')
  }
}
