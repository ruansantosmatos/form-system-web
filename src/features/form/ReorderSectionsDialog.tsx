'use client'
import { CSS } from '@dnd-kit/utilities'
import { useState } from 'react'
import { GripVertical } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import type { SectionWithFields } from '@/src/types'
import { restrictToVerticalAxis, restrictToWindowEdges } from '@dnd-kit/modifiers'
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/src/components/ui/dialog'
import {
  closestCenter,
  DndContext,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'

interface SortableItemProps {
  section: SectionWithFields
  index: number
  total: number
}

interface ReorderSectionsDialogProps {
  open: boolean
  sections: SectionWithFields[]
  onOpenChange: (open: boolean) => void
  onSave: (reordered: SectionWithFields[]) => Promise<void>
}

function SortableItem({ section, index, total }: SortableItemProps) {
  const { listeners, attributes, setNodeRef, transform, transition, isDragging } = useSortable({
    id: section.id,
  })

  return (
    <div
      ref={setNodeRef}
      suppressHydrationWarning
      className="flex touch-none items-center gap-3 rounded-md border bg-white px-3 py-3"
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }}
    >
      <button
        {...attributes}
        {...listeners}
        type="button"
        suppressHydrationWarning
        className="text-muted-foreground shrink-0 cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="size-5" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{section.title}</p>
        <p className="text-muted-foreground text-xs">
          Seção {index + 1} de {total}
        </p>
      </div>
    </div>
  )
}

export function ReorderSectionsDialog({ open, sections, onOpenChange, onSave }: ReorderSectionsDialogProps) {
  const [saving, setSaving] = useState(false)
  const [localSections, setLocalSections] = useState<SectionWithFields[]>(sections)
  const [prevOpen, setPrevOpen] = useState(open)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
  )

  if (open !== prevOpen) {
    setPrevOpen(open)
    if (open) setLocalSections(sections)
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = localSections.findIndex(s => s.id === active.id)
    const newIndex = localSections.findIndex(s => s.id === over.id)
    setLocalSections(arrayMove(localSections, oldIndex, newIndex))
  }

  async function handleSave() {
    setSaving(true)
    try {
      await onSave(localSections)
      onOpenChange(false)
    } finally {
      setSaving(false)
    }
  }

  function handleOpenChange(next: boolean) {
    if (!next) setLocalSections(sections)
    onOpenChange(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Reorganizar seções</DialogTitle>
        </DialogHeader>
        {localSections.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-1 rounded-md border border-dashed py-10 text-center">
            <p className="text-sm font-medium">Nenhuma seção para organizar</p>
            <p className="text-muted-foreground text-xs">Crie ao menos duas seções para poder reordená-las.</p>
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis, restrictToWindowEdges]}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={localSections.map(s => s.id)} strategy={verticalListSortingStrategy}>
              <div className="max-h-[55dvh] space-y-2 overflow-y-auto py-1 pr-1">
                {localSections.map((section, index) => (
                  <SortableItem key={section.id} section={section} index={index} total={localSections.length} />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
        <DialogFooter>
          <Button type="button" variant="ghost" className="cursor-pointer" onClick={() => handleOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            type="button"
            disabled={saving || localSections.length === 0}
            onClick={handleSave}
            className="cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
          >
            {saving ? 'Salvando…' : 'Salvar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
