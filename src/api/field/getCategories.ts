'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ApiCustomOptions, GetFieldCategoriesResponse } from '@/src/types'

export async function getFieldCategories(): Promise<GetFieldCategoriesResponse> {
  try {
    const path = '/forms/fields/categories/types'
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<GetFieldCategoriesResponse>({ path, options })
    return response as GetFieldCategoriesResponse
  } catch (error) {
    handleApiError(error, { 404: 'Categorias não encontradas.' }, 'Falha ao buscar categorias de campos.')
  }
}
