import { z } from 'zod'

export const registerSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').min(2, 'O nome deve ter no mínimo 2 caracteres'),
  email: z.string().min(1, 'E-mail é obrigatório').email('Informe um e-mail válido'),
  password: z.string().min(1, 'Senha é obrigatória').min(4, 'A senha deve ter no mínimo 4 caracteres'),
})

export type RegisterFormData = z.infer<typeof registerSchema>
