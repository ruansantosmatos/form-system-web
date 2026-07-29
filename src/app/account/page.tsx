import type { Metadata } from 'next'
import { Ia } from '@/src/api/ia'
import { Account } from '@/src/api/account'
import { AccountView } from '../../features/account/AccountView'

export const metadata: Metadata = {
  title: 'Configurações da conta',
  description: 'Gerencie a autenticação em duas etapas, o e-mail de recuperação e o provedor de IA da sua conta.',
  robots: { index: false, follow: true },
}

export default async function AccountPage() {
  const [settingsResult, providersResult] = await Promise.all([Account.getSettings(), Ia.getProviders()])

  return (
    <AccountView
      initialSettings={settingsResult.success ? settingsResult.data : null}
      initialProviders={providersResult.success ? providersResult.data : null}
    />
  )
}
