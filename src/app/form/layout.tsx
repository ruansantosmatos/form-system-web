'use client'
import Link from 'next/link'
import { cn } from '@/src/lib/utils'
import { Button } from '@/src/components/ui/button'
import { useParams, usePathname } from 'next/navigation'
import { Star, Eye, NotepadText, Palette, CirclePlus, Rows2 } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'
import { FormCommandsProvider, useFormCommands } from '@/src/features/form/FormCommandsContext'

type Tab = { label: string; segment: string }

const TABS: Tab[] = [
  { label: 'Formulário', segment: '' },
  { label: 'Dashboard', segment: 'dashboard' },
  { label: 'Configurações', segment: 'config' },
]

function FormLayoutContent({ children }: { children: React.ReactNode }) {
  const { id } = useParams<{ id: string }>()
  const pathname = usePathname()
  const { onAddSection, onAddQuestion } = useFormCommands()

  function tabHref(segment: string) {
    return segment ? `/form/${id}/${segment}` : `/form/${id}`
  }

  function isActive(segment: string) {
    const href = tabHref(segment)
    return segment === '' ? pathname === href : pathname.startsWith(href)
  }

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden">
      <header className="z-50 shrink-0 border-b bg-white">
        <div className="flex h-14 min-w-0 items-center justify-between gap-2 px-3">
          <Link href="/home">
            <NotepadText className="size-6 shrink-0 cursor-pointer text-indigo-600 sm:size-8" />
          </Link>
          <span className="min-w-0 flex-1 truncate text-sm font-medium">Teste de UX e UI</span>
          <div className="ml-auto flex shrink-0 items-center gap-1">
            <div className="hidden items-center gap-2.5 sm:flex">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="text-muted-foreground hover:text-foreground shrink-0 cursor-pointer rounded p-0.5 transition-colors"
                  >
                    <Star className="size-5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Favoritar</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="text-muted-foreground hover:text-foreground cursor-pointer rounded p-1.5 transition-colors"
                  >
                    <Palette className="size-5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Personalizar Tema</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={onAddQuestion}
                    className="text-muted-foreground hover:text-foreground cursor-pointer rounded p-1.5 transition-colors"
                  >
                    <CirclePlus className="size-5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Adicionar pergunta</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={onAddSection}
                    className="text-muted-foreground hover:text-foreground cursor-pointer rounded p-1.5 transition-colors"
                  >
                    <Rows2 className="size-5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Adicionar seção</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    className="text-muted-foreground hover:text-foreground cursor-pointer rounded p-1.5 transition-colors"
                  >
                    <Eye className="size-5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>Visualizar</TooltipContent>
              </Tooltip>
            </div>
          </div>
          <Button size="default" className="cursor-pointer rounded-sm bg-indigo-600 text-white hover:bg-indigo-700">
            Publicar
          </Button>
        </div>
        <nav className="flex justify-center">
          {TABS.map(tab => (
            <Link
              key={tab.segment}
              href={tabHref(tab.segment)}
              className={cn(
                'border-b-2 px-6 py-2.5 text-sm transition-colors',
                isActive(tab.segment)
                  ? 'border-indigo-600 font-medium text-indigo-600'
                  : 'text-muted-foreground hover:text-foreground border-transparent',
              )}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="flex-1 overflow-x-hidden overflow-y-auto">{children}</main>
    </div>
  )
}

export default function FormLayout({ children }: { children: React.ReactNode }) {
  return (
    <FormCommandsProvider>
      <FormLayoutContent>{children}</FormLayoutContent>
    </FormCommandsProvider>
  )
}
