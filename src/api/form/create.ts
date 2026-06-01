'use server'
import { cookies } from 'next/headers'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, CreateFormData, CreateFormResponse } from '@/src/types'

export async function createForm({ title, description }: CreateFormData): Promise<CreateFormResponse> {
  try {
    const path = '/forms'
    const cookieStore = await cookies()
    const user_id = Number(cookieStore.get('user_id')?.value)

    const body = JSON.stringify({ user_id, title, description })
    const options: ApiCustomOptions = { method: 'POST', body }

    const response = await httpClient<CreateFormResponse>({ path, options })
    return response as CreateFormResponse
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 400) throw new Error('Dados inválidos.')
    throw new Error('Falha ao criar formulário.')
  }
}
