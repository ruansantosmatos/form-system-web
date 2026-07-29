'use server'
import { httpClient } from '../http-client'
import { handleApiError } from '@/src/utils'
import type { ActionResult, ApiCustomOptions, GenerateFormData, GenerateFormResponse } from '@/src/types'

const errors: Record<number, string> = {
  400: 'Verifique o prompt informado ou configure um modelo de IA com uma chave de API válida.',
  402: 'Crédito insuficiente na conta para gerar o formulário com IA.',
  422: 'A IA retornou um formulário inválido. Ajuste o prompt e tente novamente.',
  429: 'Limite de requisições do provedor de IA atingido. Tente novamente em instantes.',
  504: 'O provedor de IA demorou para responder. Tente novamente.',
}

export async function generateForm(data: GenerateFormData): Promise<ActionResult<GenerateFormResponse>> {
  try {
    const path = '/forms/generate'
    const body = JSON.stringify(data)
    const options: ApiCustomOptions = { method: 'POST', body }

    const responseData = await httpClient<GenerateFormResponse>({ path, options })
    return { success: true, data: responseData }
  } catch (error) {
    return handleApiError(error, errors, 'Falha ao gerar formulário com IA.')
  }
}
