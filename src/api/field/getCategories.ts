'use server'
import { httpClient } from '../http-client'
import { ApiRequestError } from '@/src/utils'
import type { ApiCustomOptions, GetFieldCategoriesResponse } from '@/src/types'

export async function getFieldCategories(): Promise<GetFieldCategoriesResponse> {
  try {
    const path = '/forms/fields/categories/types'
    const options: ApiCustomOptions = { method: 'GET' }

    const response = await httpClient<GetFieldCategoriesResponse>({ path, options })
    return response as GetFieldCategoriesResponse
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) throw new Error('Categorias não encontradas.')
    throw new Error('Falha ao buscar categorias de campos.')
  }
}
