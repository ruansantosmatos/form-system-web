'use server'
import { httpClient } from '../http-client'
import { handleApiError, getUserFromCookies } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, CreateFormData, CreateFormResponse } from '@/src/types'

export async function createForm({ title, description }: CreateFormData): Promise<ActionResult<CreateFormResponse>> {
  try {
    const path = '/forms'
    const user = await getUserFromCookies()

    if (!user) return { success: false, message: 'Usuário não autenticado.' }

    const user_id = user.id
    const body = JSON.stringify({ user_id, title, description })
    const options: ApiCustomOptions = { method: 'POST', body }

    const data = await httpClient<CreateFormResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 400: 'Dados inválidos.' }, 'Falha ao criar formulário.')
  }
}
