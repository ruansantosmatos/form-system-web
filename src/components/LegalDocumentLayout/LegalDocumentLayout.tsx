import { ClipboardList } from 'lucide-react'

interface LegalDocumentLayoutProps {
  title: string
  updatedAt: string
  children: React.ReactNode
}

export function LegalDocumentLayout({ title, updatedAt, children }: LegalDocumentLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-indigo-50">
      <header className="bg-background flex h-14 w-full shrink-0 items-center border-b px-4 shadow-sm sm:h-16 sm:px-6">
        <a href="/login" className="flex items-center gap-1.5 sm:gap-2">
          <div className="rounded-lg bg-indigo-600 p-1.5 text-white sm:rounded-xl sm:p-2">
            <ClipboardList className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-gray-900 sm:text-base">FormSystem</span>
        </a>
      </header>
      <main className="flex flex-1 items-start justify-center overflow-y-auto px-3 py-8 sm:px-6 sm:py-12">
        <article className="border-border w-full min-w-0 max-w-3xl space-y-6 rounded-2xl border bg-white p-5 shadow-sm sm:space-y-8 sm:p-8">
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">{title}</h1>
            <p className="text-muted-foreground text-xs sm:text-sm">Última atualização em {updatedAt}</p>
          </div>
          <div className="min-w-0 space-y-6 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-gray-900 sm:[&_h2]:text-lg [&_li]:leading-relaxed [&_li]:wrap-break-word [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:wrap-break-word [&_p]:text-gray-700 [&_section]:space-y-2.5 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:text-sm [&_ul]:text-gray-700">
            {children}
          </div>
          <p className="text-muted-foreground border-border border-t pt-5 text-center text-xs sm:pt-6">
            Dúvidas sobre este documento? Entre em contato pelo e-mail{' '}
            <a href="mailto:ruansanttosmattos02@gmail.com" className="text-indigo-600 hover:underline">
              ruansanttosmattos02@gmail.com
            </a>
            .
          </p>
        </article>
      </main>
    </div>
  )
}
