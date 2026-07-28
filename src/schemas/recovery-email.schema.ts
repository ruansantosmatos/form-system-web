import { z } from 'zod'

export const recoveryEmailSchema = z.object({
  recovery_email: z.string().min(1, 'E-mail é obrigatório').email('Informe um e-mail válido'),
})

export type RecoveryEmailFormData = z.infer<typeof recoveryEmailSchema>

export const recoveryEmailVerifySchema = z.object({
  code: z
    .string()
    .min(1, 'Código é obrigatório')
    .regex(/^\d{6}$/, 'Informe os 6 dígitos do código'),
})

export type RecoveryEmailVerifyFormData = z.infer<typeof recoveryEmailVerifySchema>
