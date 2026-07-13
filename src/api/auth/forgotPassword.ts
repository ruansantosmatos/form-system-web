'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, ForgotPasswordData } from '@/src/types'

export async function forgotPassword({ email }: ForgotPasswordData): Promise<ActionResult<void>> {
  try {
    const path = '/auth/forgot-password'
    const body = JSON.stringify({ email })
    const options: ApiCustomOptions = { method: 'POST', body }

    await httpClient<void>({ path, options })
    return { success: true, data: undefined }
  } catch (error) {
    return handleApiError(
      error,
      { 404: 'Não encontramos uma conta com este e-mail.' },
      'Falha ao solicitar a redefinição de senha.',
    )
  }
}
