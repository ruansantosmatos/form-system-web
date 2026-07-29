import Link from 'next/link'
import { BrainCircuit, KeyRound, ShieldCheck, Sparkles, SlidersHorizontal } from 'lucide-react'

const POINTS = [
  {
    icon: BrainCircuit,
    title: 'Escolha o provedor',
    description:
      'Conecte-se aos principais provedores de IA do mercado e use o que já faz parte do seu fluxo de trabalho.',
  },
  {
    icon: KeyRound,
    title: 'Cadastre sua própria chave',
    description:
      'Use sua chave de API e pague apenas o provedor pelo que consumir — sem mensalidade para usar a IA no FormSystem.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Escolha o modelo ideal',
    description:
      'Compare os modelos disponíveis de cada provedor e ative o que melhor equilibra custo e qualidade para você.',
  },
]

export function AiSection() {
  return (
    <section id="ia" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Inteligência artificial
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Gere formulários inteiros com IA, sem pagar mensalidade
          </h2>
          <p className="text-muted-foreground mt-3 text-base sm:text-lg">
            Descreva o que você precisa, escolha o provedor e o modelo de IA, e o FormSystem monta as seções e perguntas
            para você.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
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
        <div className="mt-6 flex flex-col items-start gap-4 rounded-xl border border-indigo-100 bg-indigo-50/60 p-6 sm:flex-row sm:items-center">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
            <ShieldCheck className="size-5 text-indigo-600" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-900">Sua chave, armazenada com segurança</h3>
            <p className="text-muted-foreground mt-1 text-sm">
              Sua chave de API fica salva de forma criptografada, nunca é exibida por completo e pode ser removida
              quando quiser. Veja mais em{' '}
              <Link href="#seguranca" className="font-medium text-indigo-600 hover:underline">
                segurança e privacidade
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
