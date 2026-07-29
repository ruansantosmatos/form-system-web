import { z } from 'zod'

export const twoFactorConfirmSchema = z.object({
  code: z
    .string()
    .min(1, 'Código é obrigatório')
    .regex(/^\d{6}$/, 'Informe os 6 dígitos do código'),
})

export type TwoFactorConfirmFormData = z.infer<typeof twoFactorConfirmSchema>

export const twoFactorCodeSchema = z.object({
  code: z.string().min(1, 'Código é obrigatório'),
})

export type TwoFactorCodeFormData = z.infer<typeof twoFactorCodeSchema>
