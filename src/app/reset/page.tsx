import type { Metadata } from 'next'
import { ResetPasswordView } from './ResetPasswordView'

export const metadata: Metadata = {
  title: 'Redefinir senha',
  description: 'Defina uma nova senha para sua conta do FormSystem.',
  robots: { index: false, follow: true },
}

export default function ResetPasswordPage() {
  return <ResetPasswordView />
}
