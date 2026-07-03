'use client'
import { cn } from '@/src/lib/utils'
import { useState } from 'react'
import { ArrowDown, TriangleAlert } from 'lucide-react'
import { Label } from '@/src/components/ui/label'
import { Button } from '@/src/components/ui/button'
import type { SectionWithFields } from '@/src/types'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/src/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog'

interface MergeSectionsDialogProps {
  open: boolean
  sections: SectionWithFields[]
  onOpenChange: (open: boolean) => void
  onMerge: (sourceId: number, destinationId: number) => Promise<void>
}

function sectionName(section: SectionWithFields, index: number): string {
  return section.title?.trim() || `Seção ${index + 1}`
}

function fieldCount(section: SectionWithFields): string {
  const n = section.fields.length
  return `${n} ${n === 1 ? 'pergunta' : 'perguntas'}`
}

export function MergeSectionsDialog({ open, sections, onOpenChange, onMerge }: MergeSectionsDialogProps) {
  const [sourceId, setSourceId] = useState<number | null>(null)
  const [destinationId, setDestinationId] = useState<number | null>(null)
  const [merging, setMerging] = useState(false)

  const sourceIndex = sections.findIndex(s => s.id === sourceId)
  const destinationIndex = sections.findIndex(s => s.id === destinationId)

  const source = sourceIndex >= 0 ? sections[sourceIndex] : null
  const destination = destinationIndex >= 0 ? sections[destinationIndex] : null

  const canMerge = source !== null && destination !== null
  const totalAfterMerge = (source?.fields.length ?? 0) + (destination?.fields.length ?? 0)

  function handleOpenChange(next: boolean) {
    if (!next) {
      setSourceId(null)
      setDestinationId(null)
    }
    onOpenChange(next)
  }

  function handleSourceChange(val: string) {
    const id = Number(val)
    setSourceId(id)
    if (id === destinationId) setDestinationId(null)
  }

  async function handleMerge() {
    if (!canMerge) return
    setMerging(true)
    try {
      await onMerge(source!.id, destination!.id)
      handleOpenChange(false)
    } catch {
      // error is surfaced by the parent via the exception banner
    } finally {
      setMerging(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-sm" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Mesclar seções</DialogTitle>
          <DialogDescription>As perguntas da seção de origem serão movidas para a seção de destino.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label className="text-muted-foreground text-xs">Seção de origem</Label>
            <Select value={sourceId?.toString() ?? ''} onValueChange={handleSourceChange}>
              <SelectTrigger
                className={cn(
                  'w-full transition-colors',
                  sourceId !== null && 'border-indigo-400 bg-indigo-50/60 text-indigo-700',
                )}
              >
                <SelectValue placeholder="Selecione a seção de origem" />
              </SelectTrigger>
              <SelectContent>
                {sections.map((section, index) => (
                  <SelectItem key={section.id} value={section.id.toString()}>
                    <span className="flex-1">{sectionName(section, index)}</span>
                    <span className="text-muted-foreground ml-2 text-xs">{fieldCount(section)}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-center">
            <div className="flex size-7 items-center justify-center rounded-full border bg-gray-50">
              <ArrowDown className="size-3.5 text-gray-400" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-muted-foreground text-xs">Seção de destino</Label>
            <Select value={destinationId?.toString() ?? ''} onValueChange={val => setDestinationId(Number(val))}>
              <SelectTrigger
                className={cn(
                  'w-full transition-colors',
                  destinationId !== null && 'border-indigo-400 bg-indigo-50/60 text-indigo-700',
                )}
              >
                <SelectValue placeholder="Selecione a seção de destino" />
              </SelectTrigger>
              <SelectContent>
                {sections
                  .map((section, index) => ({ section, index }))
                  .filter(({ section }) => section.id !== sourceId)
                  .map(({ section, index }) => (
                    <SelectItem key={section.id} value={section.id.toString()}>
                      <span className="flex-1">{sectionName(section, index)}</span>
                      <span className="text-muted-foreground ml-2 text-xs">{fieldCount(section)}</span>
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        {canMerge && (
          <div className="rounded-md bg-indigo-50 px-4 py-3">
            <p className="text-sm font-medium text-indigo-700">{sectionName(destination!, destinationIndex)}</p>
            <p className="mt-0.5 text-xs text-indigo-600/80">
              Ficará com {totalAfterMerge} {totalAfterMerge === 1 ? 'pergunta' : 'perguntas'} após a mesclagem
            </p>
          </div>
        )}
        <div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2.5">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-amber-600" />
          <span className="text-xs text-amber-800">
            A seção de origem será excluída permanentemente após a mesclagem.
          </span>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" className="cursor-pointer" onClick={() => handleOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            type="button"
            disabled={!canMerge || merging}
            onClick={handleMerge}
            className="cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
          >
            {merging ? 'Mesclando…' : 'Mesclar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
