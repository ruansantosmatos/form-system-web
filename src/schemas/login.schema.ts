import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().min(1, 'E-mail é obrigatório').email('Informe um e-mail válido'),
  password: z.string().min(1, 'Senha é obrigatória').min(4, 'A senha deve ter no mínimo 4 caracteres'),
  remember: z.boolean().optional(),
})

export type LoginFormData = z.infer<typeof loginSchema>
