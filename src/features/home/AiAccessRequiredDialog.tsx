'use client'
import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog'

interface AiAccessRequiredDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AiAccessRequiredDialog({ open, onOpenChange }: AiAccessRequiredDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="w-[90vw] max-w-md rounded-xl">
        <DialogHeader>
          <div className="mb-1 flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/50">
              <Sparkles className="size-4 text-indigo-600" aria-hidden="true" />
            </div>
            <DialogTitle>Recursos de IA não configurados</DialogTitle>
          </div>
          <DialogDescription>
            Sua conta ainda não tem um provedor de IA configurado. Cadastre sua chave de API e escolha um modelo nas
            configurações da conta para gerar formulários com IA.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-2 gap-2 sm:gap-2">
          <DialogClose asChild>
            <Button
              type="button"
              variant="ghost"
              className="text-muted-foreground cursor-pointer hover:bg-indigo-50 hover:text-indigo-600"
            >
              Agora não
            </Button>
          </DialogClose>
          <Button asChild className="cursor-pointer bg-indigo-600 text-white shadow-none hover:bg-indigo-700">
            <Link href="/account">Ir para configurações</Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
