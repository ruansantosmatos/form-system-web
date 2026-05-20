import { z } from 'zod'

export const MAX_FORM_TITLE = 100
export const MAX_FORM_DESC = 150

export const createFormSchema = z.object({
  title: z
    .string()
    .min(1, 'O título é obrigatório.')
    .max(MAX_FORM_TITLE, `O título deve ter no máximo ${MAX_FORM_TITLE} caracteres.`),
  description: z.string().max(MAX_FORM_DESC, `A descrição deve ter no máximo ${MAX_FORM_DESC} caracteres.`),
})

export type CreateFormValues = z.infer<typeof createFormSchema>
