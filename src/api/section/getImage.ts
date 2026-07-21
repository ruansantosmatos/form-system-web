'use server'
import { httpClient } from '../http-client'
import { ApiRequestError, handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, ImageDownloadResult } from '@/src/types'

export async function getSectionImage(
  formId: number,
  sectionId: number,
): Promise<ActionResult<ImageDownloadResult | null>> {
  try {
    const path = `/forms/${formId}/sections/${sectionId}/image`
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<ImageDownloadResult>({ path, options })
    return { success: true, data }
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) return { success: true, data: null }
    return handleApiError(error, {}, 'Falha ao buscar imagem da seção.')
  }
}
