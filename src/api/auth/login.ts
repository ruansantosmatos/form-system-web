'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, LoginData, LoginResponse } from '@/src/types'

export async function login({ email, password, remember_me }: LoginData): Promise<ActionResult<LoginResponse>> {
  try {
    const path = '/auth/login'
    const body = JSON.stringify({ email, password, remember_me })

    const options: ApiCustomOptions = { method: 'POST', body }
    const data = await httpClient<LoginResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(
      error,
      { 400: 'Email ou senha inválidos.', 429: 'Muitas tentativas. Aguarde um minuto e tente novamente.' },
      'Falha ao realizar login.',
    )
  }
}
