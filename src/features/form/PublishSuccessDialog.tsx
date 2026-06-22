'use client'
import { useState } from 'react'
import { Check, Copy, Globe } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog'

type Props = {
  hash: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PublishSuccessDialog({ open, onOpenChange, hash }: Props) {
  const [copied, setCopied] = useState(false)

  const link = `${window.location.origin}/form/respond/${hash}`

  async function handleCopy() {
    await navigator.clipboard.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-sm">
        <DialogHeader className="items-center text-center">
          <div className="mb-1 flex size-12 items-center justify-center rounded-full bg-indigo-50">
            <Globe className="size-5 text-indigo-600" />
          </div>
          <DialogTitle>Formulário publicado!</DialogTitle>
          <DialogDescription>
            Compartilhe o link abaixo para que as pessoas possam responder ao formulário.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-1.5">
          <Label className="text-muted-foreground text-xs">Link do formulário</Label>
          <div className="flex gap-2">
            <Input
              readOnly
              value={link}
              className="text-sm"
              onClick={e => (e.target as HTMLInputElement).select()}
            />
            <Button
              variant="outline"
              size="icon"
              onClick={handleCopy}
              className="shrink-0 cursor-pointer"
            >
              {copied ? <Check className="size-4 text-green-600" /> : <Copy className="size-4" />}
            </Button>
          </div>
        </div>
        <DialogFooter>
          <Button
            className="w-full cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
            onClick={() => onOpenChange(false)}
          >
            Fechar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
