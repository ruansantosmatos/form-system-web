const STEPS = [
  {
    number: '1',
    title: 'Crie seu formulário',
    description: 'Monte perguntas e seções do jeito que quiser, com salvamento automático.',
  },
  {
    number: '2',
    title: 'Publique e compartilhe o link',
    description: 'Gere um link e envie para quem precisa responder.',
  },
  {
    number: '3',
    title: 'Acompanhe as respostas',
    description: 'Veja cada envio no painel e exporte quando quiser.',
  },
]

export function HowItWorks() {
  return (
    <section className="bg-indigo-50/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Como funciona</h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {STEPS.map(({ number, title, description }) => (
            <div key={number} className="text-center">
              <div className="mx-auto flex size-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                {number}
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
