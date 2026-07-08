'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, ForgotPasswordData } from '@/src/types'

export async function forgotPassword({ email }: ForgotPasswordData): Promise<void | Error> {
  try {
    const path = '/auth/forgot-password'
    const body = JSON.stringify({ email })
    const options: ApiCustomOptions = { method: 'POST', body }

    await httpClient<void>({ path, options })
  } catch (error) {
    handleApiError(
      error,
      { 404: 'Não encontramos uma conta com este e-mail.' },
      'Falha ao solicitar a redefinição de senha.',
    )
  }
}
