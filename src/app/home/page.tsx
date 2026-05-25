'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '@/src/components/ui/input'
import { Button } from '@/src/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { Textarea } from '@/src/components/ui/textarea'
import { Card, CardContent } from '@/src/components/ui/card'
import { Avatar, AvatarFallback } from '@/src/components/ui/avatar'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'
import { List, Blocks, Search, FolderOpen, LayoutGrid, ChevronDown, ArrowDownAZ } from 'lucide-react'
import { createFormSchema, MAX_FORM_DESC, type CreateFormValues } from '@/src/schemas/create-form.schema'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/src/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/src/components/ui/dropdown-menu'
import { ColorfulPlus, FormThumbnail } from '@/src/components'

const recentForms = [
  { id: 1, title: 'Formulário sem título', date: 'Aberto 25 de abr. de 2025' },
  { id: 2, title: 'Pesquisa de satisfação', date: 'Aberto 20 de abr. de 2025' },
  { id: 3, title: 'Cadastro de clientes', date: 'Aberto 15 de abr. de 2025' },
]

export default function Home() {
  const [open, setOpen] = useState(false)

  const {
    watch,
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateFormValues>({
    resolver: zodResolver(createFormSchema),
    defaultValues: { title: '', description: '' },
  })

  const descLength = watch('description').length

  function onSubmit(data: CreateFormValues) {
    console.log(data)
    setOpen(false)
    reset()
  }

  function handleOpenChange(isOpen: boolean) {
    setOpen(isOpen)
    if (!isOpen) reset()
  }

  return (
    <>
      <header className="bg-background flex h-14 w-full items-center justify-between border-b px-2 shadow-sm sm:h-16 sm:px-4">
        <div className="flex shrink-0 items-center gap-1 pl-2 sm:gap-2 sm:pl-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Blocks className="size-5 shrink-0 text-indigo-500 sm:size-6" />
            <span className="hidden text-sm font-semibold tracking-tight sm:inline sm:text-base">Formulários</span>
          </div>
        </div>
        <div className="mx-3 flex max-w-xs flex-1 sm:mx-6 sm:max-w-lg lg:mx-8">
          <div className="relative w-full">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              className="h-9 rounded-full border-0 bg-[#f0f4f9] pl-9 focus-visible:ring-1 sm:h-10"
              placeholder="Pesquisa"
            />
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <Button variant="ghost" size="icon" className="text-muted-foreground hidden cursor-pointer sm:flex">
            <LayoutGrid className="size-5" />
          </Button>
          <Avatar className="size-8 cursor-pointer sm:size-9">
            <AvatarFallback className="bg-indigo-600 text-sm font-semibold text-white">R</AvatarFallback>
          </Avatar>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto">
        <section className="bg-muted/20 border-b px-4 py-5 sm:px-10 sm:py-7 lg:px-20">
          <h2 className="text-foreground mb-4 text-sm font-medium">Iniciar um novo formulário</h2>
          <div className="flex gap-4 overflow-x-auto pb-1 sm:overflow-visible">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Novo formulário em branco"
              className="border-border bg-card flex aspect-3/4 w-28 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 transition-all duration-150 hover:border-indigo-400 hover:shadow-md sm:w-32 md:w-36"
            >
              <ColorfulPlus />
            </button>
          </div>
          <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent showCloseButton={false} className="w-[90vw] max-w-lg rounded-xl sm:max-w-xl">
              <DialogHeader>
                <DialogTitle>Novo formulário</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="flex flex-col gap-4 py-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-title" className="text-sm font-medium">
                      Título <span className="text-destructive">*</span>
                    </label>
                    <Input
                      id="form-title"
                      {...register('title')}
                      placeholder={'Ex: Pesquisa de satisfação'}
                      className={
                        errors.title
                          ? 'bg-destructive/5 border-destructive focus-visible:ring-destructive/30 border focus-visible:ring-1'
                          : 'border-0 bg-[#f0f4f9] focus-visible:ring-1 focus-visible:ring-indigo-400/60'
                      }
                    />
                    {errors.title && <p className="text-destructive text-xs">{errors.title.message}</p>}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-desc" className="text-sm font-medium">
                      Descrição <span className="text-muted-foreground font-normal">(opcional)</span>
                    </label>
                    <Textarea
                      rows={5}
                      id="form-desc"
                      maxLength={MAX_FORM_DESC}
                      {...register('description')}
                      aria-invalid={!!errors.description}
                      placeholder="Descreva brevemente o objetivo deste formulário.."
                      className="field-sizing-fixed resize-none overflow-x-hidden border-0 bg-[#f0f4f9] wrap-break-word focus-visible:ring-1 focus-visible:ring-indigo-400/60"
                    />
                    <p className={'text-muted-foreground text-right text-xs transition-colors'}>
                      {descLength}/{MAX_FORM_DESC}
                    </p>
                  </div>
                </div>
                <DialogFooter className="mt-2 gap-2 sm:gap-2">
                  <DialogClose asChild>
                    <Button
                      type="button"
                      variant="ghost"
                      className="text-muted-foreground cursor-pointer hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      Cancelar
                    </Button>
                  </DialogClose>
                  <Button
                    type="submit"
                    className="cursor-pointer bg-indigo-600 text-white shadow-none hover:bg-indigo-700"
                  >
                    Criar formulário
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </section>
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
            {recentForms.map(form => (
              <Card
                key={form.id}
                className="cursor-pointer gap-0 rounded-lg py-0 transition-shadow duration-150 hover:shadow-md"
              >
                <FormThumbnail />
                <CardContent className="px-3 py-2.5">
                  <p className="truncate text-xs leading-snug font-medium sm:text-sm">{form.title}</p>
                  <div className="mt-1 flex items-center gap-1">
                    <List className="size-3 shrink-0 text-indigo-600 sm:size-3.5" />
                    <p className="text-muted-foreground truncate text-[10px] sm:text-xs">{form.date}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
