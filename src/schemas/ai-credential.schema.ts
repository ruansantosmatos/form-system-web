import { z } from 'zod'

export const aiCredentialSchema = z.object({
  api_key: z.string().min(1, 'Chave de API é obrigatória'),
  label: z.string().max(60, 'Use no máximo 60 caracteres').optional(),
})

export type AiCredentialFormData = z.infer<typeof aiCredentialSchema>
