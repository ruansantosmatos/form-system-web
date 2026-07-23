'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { AccountSettings, ActionResult, ApiCustomOptions } from '@/src/types'

export async function getSettings(): Promise<ActionResult<AccountSettings>> {
  try {
    const path = '/account/settings'
    const options: ApiCustomOptions = { method: 'GET' }

    const data = await httpClient<AccountSettings>({ path, options })
    return { success: true, data }
  } catch (error) {
    return handleApiError(error, {}, 'Falha ao carregar as configurações da conta.')
  }
}
