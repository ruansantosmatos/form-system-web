import type { Metadata } from 'next'
import { ForgotPasswordView } from './ForgotPasswordView'

export const metadata: Metadata = {
  title: 'Recuperar senha',
  description: 'Recupere o acesso à sua conta do FormSystem.',
  robots: { index: false, follow: true },
}

export default function ForgotPasswordPage() {
  return <ForgotPasswordView />
}
