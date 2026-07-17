import { Star, Lock, List, Globe, GripVertical, ClipboardList } from 'lucide-react'

const FEATURES = [
  {
    icon: GripVertical,
    title: 'Editor rápido e intuitivo',
    description:
      'Arraste e solte perguntas e seções, duplique com um clique e conte com salvamento automático — sem botão de salvar.',
  },
  {
    icon: ClipboardList,
    title: '7 tipos de campo',
    description:
      'Texto curto, texto longo, múltipla escolha e caixa de seleção (com opção "Outro"), data, hora e data e hora.',
  },
  {
    icon: Globe,
    title: 'Publique com um link',
    description: 'Gere um link compartilhável com data de expiração, limite de respostas e resposta única ou editável.',
  },
  {
    icon: Lock,
    title: 'Controle de acesso',
    description: 'Exija login para responder quando precisar restringir quem pode enviar respostas.',
  },
  {
    icon: List,
    title: 'Painel de respostas',
    description: 'Veja cada envio em detalhe e exporte os dados coletados quando precisar.',
  },
  {
    icon: Star,
    title: 'Favoritos e busca',
    description: 'Organize seus formulários favoritando, pesquisando e filtrando por status.',
  },
]

export function FeaturesGrid() {
  return (
    <section id="recursos" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Tudo que você precisa para coletar respostas
          </h2>
          <p className="text-muted-foreground mt-3 text-base sm:text-lg">
            Do primeiro rascunho à análise das respostas, sem sair de um só lugar.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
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
