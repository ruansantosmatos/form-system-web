'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, RegisterData, RegisterResponse } from '@/src/types'

export async function register({ name, email, password }: RegisterData): Promise<RegisterResponse | Error> {
  try {
    const path = '/auth/register'
    const body = JSON.stringify({ name, email, password })
    const options: ApiCustomOptions = { method: 'POST', body }

    const response = await httpClient<RegisterResponse>({ path, options })
    return response
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 409) throw new Error('Este e-mail já está em uso.')
    throw new Error('Falha ao realizar o cadastro.')
  }
}
