import type { ActionResult } from '@/src/types'

export async function getImageFromSignedUrl(url: string): Promise<ActionResult<string>> {
  try {
    const response = await fetch(url)
    if (!response.ok) return { success: false, message: 'Falha ao buscar imagem.' }
    const blob = await response.blob()
    return { success: true, data: URL.createObjectURL(blob) }
  } catch {
    return { success: false, message: 'Falha ao buscar imagem.' }
  }
}
