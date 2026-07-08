'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, ResetPasswordData } from '@/src/types'

export async function resetPassword({ token, password }: ResetPasswordData): Promise<void | Error> {
  try {
    const path = '/auth/reset-password'
    const body = JSON.stringify({ token, password })
    const options: ApiCustomOptions = { method: 'POST', body }

    await httpClient<void>({ path, options })
  } catch (error) {
    handleApiError(error, { 400: 'Token inválido ou expirado.' }, 'Falha ao redefinir a senha.')
  }
}
