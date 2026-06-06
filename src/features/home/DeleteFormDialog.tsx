'use client'
import { Trash2 } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import {
  Dialog,
  DialogTitle,
  DialogFooter,
  DialogHeader,
  DialogContent,
  DialogDescription,
} from '@/src/components/ui/dialog'

interface DeleteFormDialogProps {
  open: boolean
  formTitle?: string
  onConfirm: () => void
  onOpenChange: (open: boolean) => void
}

export function DeleteFormDialog({ open, onOpenChange, formTitle, onConfirm }: DeleteFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-sm">
        <DialogHeader className="items-center text-center">
          <div className="bg-destructive/10 mb-1 flex size-12 items-center justify-center rounded-full">
            <Trash2 className="text-destructive size-5" />
          </div>
          <DialogTitle>Excluir formulário?</DialogTitle>
          <DialogDescription>
            O formulário <span className="text-foreground font-medium break-all">"{formTitle}"</span> será excluído
            permanentemente. Esta ação não pode ser desfeita.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" className="cursor-pointer" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            className="bg-destructive hover:bg-destructive/85 focus-visible:ring-destructive/30 cursor-pointer text-white"
            onClick={onConfirm}
          >
            <Trash2 className="size-4" />
            Sim, excluir
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
