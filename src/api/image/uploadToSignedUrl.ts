import type { ActionResult } from '@/src/types'

export async function uploadImageToSignedUrl(url: string, file: File): Promise<ActionResult<void>> {
  try {
    const config = { method: 'PUT', body: file, headers: { 'Content-Type': file.type } }
    const response = await fetch(url, config)
    
    if (!response.ok) return { success: false, message: 'Falha ao enviar imagem.' }
    return { success: true, data: undefined }
  } catch {
    return { success: false, message: 'Falha ao enviar imagem.' }
  }
}
