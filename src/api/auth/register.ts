'use server'
import { cookies } from 'next/headers'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, RegisterData, RegisterResponse } from '@/src/types'

export async function register({ name, email, password }: RegisterData): Promise<RegisterResponse | Error> {
  try {
    const path = '/auth/register'
    const cookieStore = await cookies()

    const body = JSON.stringify({ name, email, password })
    const options: ApiCustomOptions = { method: 'POST', body }

    const response = await httpClient<RegisterResponse>({ path, options })
    const { session, user } = response as RegisterResponse

    cookieStore.set('session_id', session.session_id, { httpOnly: true })
    cookieStore.set('user_id', user.id, { httpOnly: true })

    return response
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 409) throw new Error('Este e-mail já está em uso.')
    throw new Error('Falha ao realizar o cadastro.')
  }
}
