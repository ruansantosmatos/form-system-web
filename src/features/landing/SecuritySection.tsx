import { Lock, ShieldCheck, Smartphone, TriangleAlert } from 'lucide-react'

const POINTS = [
  {
    icon: ShieldCheck,
    title: 'Conforme a LGPD',
    description: 'Tratamos dados pessoais de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).',
  },
  {
    icon: Lock,
    title: 'Sessões protegidas',
    description: 'Cookies de autenticação com atributo HttpOnly, reduzindo o risco de acesso indevido pelo navegador.',
  },
  {
    icon: Smartphone,
    title: 'Autenticação em duas etapas',
    description:
      'Ative o 2FA nas configurações da conta e use apps como Google Authenticator, Authy ou Microsoft Authenticator para confirmar o login.',
  },
  {
    icon: TriangleAlert,
    title: 'Aviso a quem responde',
    description: 'Alertamos quem responde a nunca informar senhas ou dados de cartão em um formulário.',
  },
]

export function SecuritySection() {
  return (
    <section id="seguranca" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Seus dados, protegidos</h2>
          <p className="text-muted-foreground mt-3 text-base sm:text-lg">
            Segurança e privacidade não são um extra — fazem parte de como o FormSystem foi construído.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-xl border bg-white p-6 shadow-sm">
              <div className="flex size-12 items-center justify-center rounded-full bg-indigo-50">
                <Icon className="size-5 text-indigo-600" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">{title}</h3>
              <p className="text-muted-foreground mt-1.5 text-sm">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
