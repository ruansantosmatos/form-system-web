import { z } from 'zod'

export const MAX_GENERATE_PROMPT = 4000

export const generateFormSchema = z.object({
  prompt: z
    .string()
    .min(1, 'Descreva o formulário que deseja criar.')
    .max(MAX_GENERATE_PROMPT, `O prompt deve ter no máximo ${MAX_GENERATE_PROMPT} caracteres.`),
})

export type GenerateFormValues = z.infer<typeof generateFormSchema>
