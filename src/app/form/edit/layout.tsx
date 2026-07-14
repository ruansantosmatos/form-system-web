'use client'
import Link from 'next/link'
import { cn } from '@/src/lib/utils'
import { Form } from '@/src/api/form'
import { useEffect, useState } from 'react'
import { useFormTitle } from '@/src/hooks'
import { Publication } from '@/src/api/publication'
import { Button } from '@/src/components/ui/button'
import { useParams, usePathname } from 'next/navigation'
import { FormTitleProvider } from '@/src/providers'
import { PublishSuccessDialog } from '@/src/features/form/PublishSuccessDialog'
import { Star, Eye, NotepadText, Loader2, SlidersHorizontal } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'
import type { ActionResult } from '@/src/types'

type Tab = { label: string; segment: string }

function unwrap<T>(result: ActionResult<T>): T | undefined {
  if (result.success) return result.data
  alert(result.message)
  return undefined
}

const TABS: Tab[] = [
  { label: 'Formulário', segment: '' },
  { label: 'Respostas', segment: 'dashboard' },
  { label: 'Configurações', segment: 'config' },
]

export default function FormLayout({ children }: { children: React.ReactNode }) {
  return (
    <FormTitleProvider>
      <FormLayoutContent>{children}</FormLayoutContent>
    </FormTitleProvider>
  )
}

function FormLayoutContent({ children }: { children: React.ReactNode }) {
  const { id } = useParams<{ id: string }>()
  const formId = Number(id)
  const pathname = usePathname()
  const { title, setTitle } = useFormTitle()
  const [favorite, setFavorite] = useState<boolean>(false)
  const [published, setPublished] = useState<boolean>(false)
  const [publishing, setPublishing] = useState<boolean>(false)
  const [publishDialogOpen, setPublishDialogOpen] = useState(false)
  const [publicationHash, setPublicationHash] = useState<string | null>(null)

  useEffect(() => {
    if (id) fetchFormData()
  }, [id])

  async function fetchFormData() {
    const form = unwrap(await Form.getFormById(Number(id)))
    if (!form) return

    const publication = unwrap(await Publication.getPublicationByFormId(Number(id)))
    if (publication === undefined) return

    setTitle(form.title)
    setFavorite(form.is_favorite ?? false)

    setPublished(publication !== null)
    if (publication) setPublicationHash(publication.hash)
  }

  async function handleToggleFavorite() {
    const newValue = !favorite
    const result = await Form.favoriteForm(formId)
    result.success ? setFavorite(newValue) : setFavorite(false)
  }

  async function handlePublish() {
    if (published) {
      setPublishDialogOpen(true)
      return
    }

    setPublishing(true)
    const publication = unwrap(await Publication.createPublication(formId))

    if (publication) {
      setPublicationHash(publication.hash)
      setPublishDialogOpen(true)
      await fetchFormData()
    }

    setPublishing(false)
  }

  function tabHref(segment: string) {
    return segment ? `/form/edit/${formId}/${segment}` : `/form/edit/${formId}`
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
          <span className="min-w-0 flex-1 truncate text-sm font-medium">{title || 'Formulário sem título'}</span>
          <div className="ml-auto flex shrink-0 items-center gap-1">
            <div className="hidden items-center gap-2.5 sm:flex">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={handleToggleFavorite}
                    className="text-muted-foreground hover:text-foreground shrink-0 cursor-pointer rounded p-0.5 transition-colors"
                  >
                    <Star className={cn('size-5', favorite && 'fill-yellow-400 text-yellow-400')} />
                  </button>
                </TooltipTrigger>
                <TooltipContent>{favorite ? 'Remover dos favoritos' : 'Favoritar'}</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={`/form/preview?id=${formId}`}
                    className="text-muted-foreground hover:text-foreground cursor-pointer rounded p-1.5 transition-colors"
                  >
                    <Eye className="size-5" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>Visualizar</TooltipContent>
              </Tooltip>
            </div>
          </div>
          <Button
            size="default"
            onClick={handlePublish}
            disabled={publishing}
            className={cn(
              'cursor-pointer rounded-sm',
              published
                ? 'border border-indigo-600 bg-white text-indigo-600 hover:bg-indigo-50 disabled:opacity-100'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60',
            )}
          >
            {publishing && <Loader2 className="mr-1.5 size-4 animate-spin" />}
            {published ? (
              <>
                Publicado
                <SlidersHorizontal className="ml-1.5 size-4" />
              </>
            ) : (
              'Publicar'
            )}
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
      {publicationHash && (
        <PublishSuccessDialog 
          hash={publicationHash} 
          open={publishDialogOpen} 
          onOpenChange={setPublishDialogOpen} 
        />
      )}
    </div>
  )
}
