import type { Metadata } from 'next'
import { LoginView } from './LoginView'

export const metadata: Metadata = {
  title: 'Entrar',
  description: 'Acesse sua conta do FormSystem para criar, publicar e gerenciar seus formulários.',
}

export default function LoginPage() {
  return <LoginView />
}
