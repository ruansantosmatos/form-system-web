import type { Metadata } from 'next'
import { RegisterView } from './RegisterView'

export const metadata: Metadata = {
  title: 'Criar conta',
  description: 'Crie sua conta gratuita no FormSystem e comece a criar formulários online em minutos.',
}

export default function RegisterPage() {
  return <RegisterView />
}
