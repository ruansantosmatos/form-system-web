'use client'
import { MailCheck, TriangleAlert } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog'

type SubmissionExportDialogProps = {
  open: boolean
  status: 'success' | 'error'
  message: string
  onOpenChange: (open: boolean) => void
}

export function SubmissionExportDialog({ open, status, message, onOpenChange }: SubmissionExportDialogProps) {
  const isSuccess = status === 'success'

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-sm">
        <DialogHeader className="items-center text-center">
          <div
            className={`mb-1 flex size-12 items-center justify-center rounded-full ${
              isSuccess ? 'bg-indigo-50' : 'bg-red-50'
            }`}
          >
            {isSuccess ? (
              <MailCheck className="size-5 text-indigo-600" />
            ) : (
              <TriangleAlert className="size-5 text-red-500" />
            )}
          </div>
          <DialogTitle>{isSuccess ? 'Exportação solicitada' : 'Não foi possível exportar'}</DialogTitle>
          <DialogDescription>{message}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            className={`w-full cursor-pointer ${isSuccess ? 'bg-indigo-600 text-white hover:bg-indigo-700' : ''}`}
            variant={isSuccess ? 'default' : 'outline'}
            onClick={() => onOpenChange(false)}
          >
            Entendi
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
