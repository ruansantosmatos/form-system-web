'use client'
import { Form } from '@/src/api/form'
import { FormDialog } from './FormDialog'
import type { FormSummary } from '@/src/types'
import { useState, useTransition } from 'react'
import { FormThumbnail } from '@/src/components'
import { Button } from '@/src/components/ui/button'
import { DeleteFormDialog } from './DeleteFormDialog'
import { Skeleton } from '@/src/components/ui/skeleton'
import { Card, CardContent } from '@/src/components/ui/card'
import { type CreateFormValues } from '@/src/schemas/create-form.schema'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'
import { List, FolderOpen, ChevronDown, ArrowDownAZ, FileX2, Trash2, MoreVertical, Pencil } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/src/components/ui/dropdown-menu'

interface RecentFormsSectionProps {
  forms: FormSummary[]
  isLoading?: boolean
  onSuccess: () => void
  onError: (message: string) => void
}

export function RecentFormsSection({ forms, isLoading, onSuccess, onError }: RecentFormsSectionProps) {
  const [formToDelete, setFormToDelete] = useState<FormSummary | null>(null)
  const [formToEdit, setFormToEdit] = useState<FormSummary | null>(null)
  const [editKey, setEditKey] = useState(0)
  const [isUpdating, startUpdateTransition] = useTransition()

  function formatLastOpened(dateStr: string | null, fallback: string): string {
    const date = new Date(dateStr ?? fallback)
    return `Aberto ${date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' })}`
  }

  function handleEditClick(form: FormSummary, event: React.MouseEvent) {
    event.stopPropagation()
    setFormToEdit(form)
    setEditKey(k => k + 1)
  }

  function handleDeleteClick(form: FormSummary, event: React.MouseEvent) {
    event.stopPropagation()
    setFormToDelete(form)
  }

  function onEditSubmit(data: CreateFormValues) {
    if (!formToEdit) return
    startUpdateTransition(async () => {
      try {
        await Form.updateForm(formToEdit.id, data)
        setFormToEdit(null)
        onSuccess()
      } catch (error) {
        const exception = (error as Error).message
        onError(exception)
      }
    })
  }

  function onDeleteConfirm() {
    if (!formToDelete) return
    startUpdateTransition(async () => {
      try {
        await Form.deleteForm(formToDelete.id)
        setFormToDelete(null)
        onSuccess()
      } catch (error) {
        const exception = (error as Error).message
        onError(exception)
      }
    })
  }

  return (
    <>
      <section className="px-4 py-5 sm:px-10 sm:py-7 lg:px-20">
        <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-semibold">Formulários recentes</h2>
          <div className="flex items-center justify-between gap-2 sm:justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="text-muted-foreground h-9 cursor-pointer gap-1 px-2 text-xs sm:px-3 sm:text-sm"
                >
                  Pertencem a qualquer pessoa
                  <ChevronDown className="size-3.5 shrink-0" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" onCloseAutoFocus={e => e.preventDefault()}>
                <DropdownMenuItem className="cursor-pointer">Qualquer pessoa</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">Somente eu</DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">Não sou o proprietário</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="flex items-center gap-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground size-8 cursor-pointer"
                    aria-label="Visualização em lista"
                  >
                    <List className="size-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Visualização em lista</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground size-8 cursor-pointer"
                    aria-label="Ordenar de A a Z"
                  >
                    <ArrowDownAZ className="size-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Ordenar de A a Z</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground size-8 cursor-pointer"
                    aria-label="Pastas"
                  >
                    <FolderOpen className="size-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Pastas</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="gap-0 overflow-hidden rounded-lg py-0">
                <Skeleton className="aspect-4/3 w-full rounded-none" />
                <CardContent className="flex flex-col gap-2 px-3 py-2.5">
                  <Skeleton className="h-3.5 w-4/5" />
                  <Skeleton className="h-3 w-3/5" />
                </CardContent>
              </Card>
            ))
          ) : forms.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
              <FileX2 className="text-muted-foreground/30 mb-4 size-12" />
              <p className="text-foreground text-sm font-medium">Nenhum formulário encontrado</p>
            </div>
          ) : (
            forms.map(form => (
              <Card
                key={form.id}
                className="group cursor-pointer gap-0 rounded-lg py-0 transition-shadow duration-150 hover:shadow-md"
              >
                <div className="relative">
                  <FormThumbnail />
                  <div className="absolute top-1.5 right-1.5 opacity-100 transition-opacity duration-150 lg:opacity-0 lg:group-hover:opacity-100">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          onClick={event => event.stopPropagation()}
                          className="flex cursor-pointer items-center justify-center rounded-sm bg-black/40 p-1 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
                          aria-label="Opções do formulário"
                        >
                          <MoreVertical className="size-4" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" onCloseAutoFocus={event => event.preventDefault()}>
                        <DropdownMenuItem
                          className="cursor-pointer"
                          onClick={event => { handleEditClick(form, event) }}
                        >
                          <Pencil className="size-4" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          className="cursor-pointer"
                          onClick={event => { handleDeleteClick(form, event) }}
                        >
                          <Trash2 className="size-4" />
                          Excluir
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                <CardContent className="px-3 py-2.5">
                  <p className="truncate text-xs leading-snug font-medium sm:text-sm">{form.title}</p>
                  <div className="mt-1 flex items-center gap-1">
                    <List className="size-3 shrink-0 text-indigo-600 sm:size-3.5" />
                    <p className="text-muted-foreground truncate text-[10px] sm:text-xs">
                      {form.last_opened_at !== null
                        ? formatLastOpened(form.last_opened_at, form.updated_at)
                        : 'Nunca aberto'}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </section>
      <FormDialog
        key={editKey}
        mode="edit"
        isPending={isUpdating}
        onSubmit={onEditSubmit}
        open={formToEdit !== null}
        onOpenChange={open => !open && setFormToEdit(null)}
        defaultValues={formToEdit ? { title: formToEdit.title, description: formToEdit.description ?? '' } : undefined}
      />
      <DeleteFormDialog
        onConfirm={onDeleteConfirm}
        open={formToDelete !== null}
        formTitle={formToDelete?.title}
        onOpenChange={open => !open && setFormToDelete(null)}
      />
    </>
  )
}
