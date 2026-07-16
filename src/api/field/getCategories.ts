'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, GetFieldCategoriesResponse } from '@/src/types'

export async function getFieldCategories(): Promise<ActionResult<GetFieldCategoriesResponse>> {
  try {
    const path = '/forms/fields/categories/types'
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<GetFieldCategoriesResponse>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, { 404: 'Categorias não encontradas.' }, 'Falha ao buscar categorias de campos.')
  }
}
