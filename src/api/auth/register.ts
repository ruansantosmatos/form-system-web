'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, RegisterData, RegisterResponse } from '@/src/types'

export async function register({ name, email, password }: RegisterData): Promise<ActionResult<RegisterResponse>> {
  try {
    const path = '/auth/register'
    const body = JSON.stringify({ name, email, password })
    const options: ApiCustomOptions = { method: 'POST', body }

    const data = await httpClient<RegisterResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 409: 'Este e-mail já está em uso.' }, 'Falha ao realizar o cadastro.')
  }
}
