'use client'
import { Form } from '@/src/api/form'
import { FormDialog } from './FormDialog'
import type { FormSummary } from '@/src/types'
import { useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FormThumbnail } from '@/src/components'
import { Button } from '@/src/components/ui/button'
import { FormActionsMenu } from './FormActionsMenu'
import { DeleteFormDialog } from './DeleteFormDialog'
import { Toggle } from '@/src/components/ui/toggle'
import { Skeleton } from '@/src/components/ui/skeleton'
import { Card, CardContent } from '@/src/components/ui/card'
import { type CreateFormValues } from '@/src/schemas/create-form.schema'
import { List, ChevronDown, ArrowDownAZ, FileX2, FileIcon } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'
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
  onSortChange: (sort: 'asc' | 'desc' | undefined) => void
}

export function RecentFormsSection({ forms, isLoading, onSuccess, onError, onSortChange }: RecentFormsSectionProps) {
  const router = useRouter()
  const [editKey, setEditKey] = useState(0)
  const [isListView, setIsListView] = useState(false)
  const [isSortedAZ, setIsSortedAZ] = useState(false)
  const [isUpdating, startUpdateTransition] = useTransition()
  const [formToEdit, setFormToEdit] = useState<FormSummary | null>(null)
  const [formToDelete, setFormToDelete] = useState<FormSummary | null>(null)

  function formatLastOpened(dateStr: string | null, fallback: string): string {
    const date = new Date(dateStr ?? fallback)
    return `Aberto ${date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' })}`
  }

  function handleSortToggle(pressed: boolean) {
    setIsSortedAZ(pressed)
    onSortChange(pressed ? 'desc' : undefined)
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

  function handleFormClick(form: FormSummary) {
    router.push(`/form/${form.id}`)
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
                  <Toggle
                    size="default"
                    variant="indigo"
                    pressed={isListView}
                    onPressedChange={setIsListView}
                    aria-label="Visualização em lista"
                    className="text-muted-foreground size-8 cursor-pointer"
                  >
                    <List className="size-5" />
                  </Toggle>
                </TooltipTrigger>
                <TooltipContent>Visualização em lista</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Toggle
                    size="default"
                    variant="indigo"
                    pressed={isSortedAZ}
                    onPressedChange={handleSortToggle}
                    aria-label="Ordenar de A a Z"
                    className="text-muted-foreground size-8 cursor-pointer"
                  >
                    <ArrowDownAZ className="size-5" />
                  </Toggle>
                </TooltipTrigger>
                <TooltipContent>Ordenar de A a Z</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>
        <div
          className={
            isListView
              ? 'flex flex-col divide-y'
              : 'grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
          }
        >
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) =>
              isListView ? (
                <div key={i} className="flex items-center gap-4 px-2 py-3">
                  <Skeleton className="size-8 shrink-0 rounded" />
                  <Skeleton className="h-4 flex-1" />
                  <Skeleton className="h-3 w-32 shrink-0" />
                  <Skeleton className="size-8 shrink-0 rounded" />
                </div>
              ) : (
                <Card key={i} className="gap-0 overflow-hidden rounded-lg py-0">
                  <Skeleton className="aspect-4/3 w-full rounded-none" />
                  <CardContent className="flex flex-col gap-2 px-3 py-2.5">
                    <Skeleton className="h-3.5 w-4/5" />
                    <Skeleton className="h-3 w-3/5" />
                  </CardContent>
                </Card>
              ),
            )
          ) : forms.length === 0 ? (
            <div
              className={`${isListView ? '' : 'col-span-full'}flex flex-col items-center justify-center py-16 text-center`}
            >
              <FileX2 className="text-muted-foreground/30 mb-4 size-12" />
              <p className="text-foreground text-sm font-medium">Nenhum formulário encontrado</p>
            </div>
          ) : (
            forms.map(form =>
              isListView ? (
                <div
                  key={form.id}
                  onClick={() => handleFormClick(form)}
                  className="group hover:bg-muted/50 flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 transition-colors"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center">
                    <FileIcon className="size-4 text-indigo-600" />
                  </div>
                  <Link
                    href={`/form/${form.id}`}
                    onClick={e => e.stopPropagation()}
                    className="flex-1 truncate text-sm font-medium"
                  >
                    {form.title}
                  </Link>
                  <p className="text-muted-foreground hidden shrink-0 text-xs sm:block">
                    {form.last_opened_at !== null
                      ? formatLastOpened(form.last_opened_at, form.updated_at)
                      : 'Nunca aberto'}
                  </p>
                  <FormActionsMenu
                    triggerClassName="text-muted-foreground flex cursor-pointer items-center justify-center rounded-sm p-1 transition-colors hover:bg-muted"
                    onEdit={event => handleEditClick(form, event)}
                    onDelete={event => handleDeleteClick(form, event)}
                  />
                </div>
              ) : (
                <Card
                  key={form.id}
                  onClick={() => handleFormClick(form)}
                  className="group cursor-pointer gap-0 rounded-lg py-0 transition-shadow duration-150 hover:shadow-md"
                >
                  <div className="relative">
                    <FormThumbnail />
                    <div className="absolute top-1.5 right-1.5 opacity-100 transition-opacity duration-150 lg:opacity-0 lg:group-hover:opacity-100">
                      <FormActionsMenu
                        triggerClassName="flex cursor-pointer items-center justify-center rounded-sm bg-black/40 p-1 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
                        onEdit={event => handleEditClick(form, event)}
                        onDelete={event => handleDeleteClick(form, event)}
                      />
                    </div>
                  </div>
                  <CardContent className="px-3 py-2.5">
                    <Link
                      href={`/form/${form.id}`}
                      onClick={e => e.stopPropagation()}
                      className="block truncate text-xs leading-snug font-medium sm:text-sm"
                    >
                      {form.title}
                    </Link>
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
              ),
            )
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
