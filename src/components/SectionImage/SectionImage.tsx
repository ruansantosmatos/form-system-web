'use client'
import type { ContentType, CreateImageDto } from '@/src/types'
import { Loader2, Trash2 } from 'lucide-react'
import { Image as ImageApi } from '@/src/api/image'
import { Skeleton } from '@/src/components/ui/skeleton'
import { Section as SectionApi } from '@/src/api/section'
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react'

export interface SectionImageHandle {
  openFileDialog: () => void
}

interface SectionImageProps {
  formId: number
  sectionId: number
  onError?: (message: string) => void
  ref?: Ref<SectionImageHandle>
}

const MAX_SIZE_BYTES = 5 * 1024 * 1024

const ACCEPTED_TYPES: ContentType[] = ['image/png', 'image/jpeg', 'image/webp', 'image/gif']

function getImageValidationError(file: File): string | undefined {
  if (!ACCEPTED_TYPES.includes(file.type as ContentType)) {
    return 'Formato de imagem não suportado. Use PNG, JPEG, WEBP ou GIF.'
  }

  if (file.size > MAX_SIZE_BYTES) {
    return 'A imagem deve ter no máximo 5MB.'
  }
}

export function SectionImage({ formId, sectionId, onError, ref }: SectionImageProps) {
  const activeRef = useRef(true)
  const inputRef = useRef<HTMLInputElement>(null)
  const [checking, setChecking] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [imageUrl, setImageUrl] = useState<string | null>(null)

  async function loadImage() {
    setChecking(true)

    const result = await SectionApi.getSectionImage(formId, sectionId)
    if (!activeRef.current) return

    if (!result.success) {
      setChecking(false)
      return onError?.(result.message)
    }

    if (!result.data) {
      setChecking(false)
      return setImageUrl(null)
    }

    const fetched = await ImageApi.getImageFromSignedUrl(result.data.url)
    if (!activeRef.current) return

    setChecking(false)
    if (!fetched.success) return onError?.(fetched.message)
    setImageUrl(fetched.data)
  }

  useEffect(() => {
    activeRef.current = true
    loadImage()
    return () => {
      activeRef.current = false
    }
  }, [formId, sectionId, onError])

  useImperativeHandle(ref, () => ({ openFileDialog: () => inputRef.current?.click() }))

  async function handleRemove() {
    const result = await SectionApi.deleteSectionImage(formId, sectionId)
    if (!result.success) return onError?.(result.message)
    setImageUrl(null)
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''

    if (!file) return

    const validationError = getImageValidationError(file)
    if (validationError) return onError?.(validationError)

    await uploadImage(file)
  }

  async function uploadImage(file: File) {
    setUploading(true)

    const data: CreateImageDto = {
      size: file.size,
      file_name: file.name,
      content_type: file.type as ContentType,
    }

    const created = await SectionApi.createSectionImage(formId, sectionId, data)

    if (!created.success) {
      setUploading(false)
      onError?.(created.message)
      return
    }

    const uploaded = await ImageApi.uploadImageToSignedUrl(created.data.upload_url, file)
    setUploading(false)

    if (!uploaded.success) {
      onError?.(uploaded.message)
      return
    }

    setImageUrl(URL.createObjectURL(file))
  }

  const hasContent = checking || uploading || !!imageUrl

  return (
    <div className={hasContent ? 'mt-3' : undefined}>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        className="hidden"
        onChange={handleFileChange}
      />
      {checking && <Skeleton className="aspect-21/9 w-full rounded-lg sm:aspect-3/1" />}
      {!checking && uploading && (
        <div className="text-muted-foreground flex aspect-21/9 w-full items-center justify-center gap-2 rounded-lg bg-gray-50 text-sm sm:aspect-3/1">
          <Loader2 className="size-4 animate-spin" />
          Enviando imagem…
        </div>
      )}
      {!checking && !uploading && imageUrl && (
        <div className="group/image relative w-full overflow-hidden rounded-lg">
          <div className="aspect-21/9 w-full sm:aspect-3/1">
            <img src={imageUrl} alt="Imagem da seção" className="size-full object-cover" />
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="bg-destructive absolute top-2 right-2 flex size-8 cursor-pointer items-center justify-center rounded-full text-white opacity-100 shadow-md transition-opacity hover:bg-red-600 sm:opacity-0 sm:group-hover/image:opacity-100"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      )}
    </div>
  )
}
