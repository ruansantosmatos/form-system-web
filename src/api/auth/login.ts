'use server'
import { cookies } from 'next/headers'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, LoginData, LoginResponse } from '@/src/types'

export async function login({ email, password, remember_me }: LoginData): Promise<LoginResponse | Error> {
  try {
    const path = '/auth/login'
    const cookieStore = await cookies()

    const body = JSON.stringify({ email, password, remember_me })
    const options: ApiCustomOptions = { method: 'POST', body }

    const response = await httpClient<LoginResponse>({ path, options })
    const { session, user } = response as LoginResponse

    cookieStore.set('session_id', session.session_id, { httpOnly: true })
    cookieStore.set('user_id', user.id, { httpOnly: true })

    return response
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 400) throw new Error('Email ou senha inválidos.')
    throw new Error('Falha ao realizar login.')
  }
}
