'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, RegisterData, RegisterResponse } from '@/src/types'

export async function register({ name, email, password }: RegisterData): Promise<RegisterResponse | Error> {
  try {
    const path = '/auth/register'
    const body = JSON.stringify({ name, email, password })
    const options: ApiCustomOptions = { method: 'POST', body }

    const response = await httpClient<RegisterResponse>({ path, options })
    return response
  } catch (error) {
    handleApiError(error, { 409: 'Este e-mail já está em uso.' }, 'Falha ao realizar o cadastro.')
  }
}
