'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, AiProviderCatalogItem, ApiCustomOptions } from '@/src/types'

export async function getProviders(): Promise<ActionResult<AiProviderCatalogItem[]>> {
  try {
    const path = '/ai/providers'
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<AiProviderCatalogItem[]>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, {}, 'Falha ao carregar os provedores de IA.')
  }
}
