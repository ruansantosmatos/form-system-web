import type { Metadata } from 'next'
import { Account } from '@/src/api/account'
import { AccountView } from '../../features/account/AccountView'

export const metadata: Metadata = {
  title: 'Configurações da conta',
  description: 'Gerencie a autenticação em duas etapas e o e-mail de recuperação da sua conta.',
  robots: { index: false, follow: true },
}

export default async function AccountPage() {
  const result = await Account.getSettings()
  return <AccountView initialSettings={result.success ? result.data : null} />
}
