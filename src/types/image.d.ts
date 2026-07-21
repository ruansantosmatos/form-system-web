export type ContentType = 
  | 'image/png' 
  | 'image/jpeg' 
  | 'image/webp' 
  | 'image/gif'

export type Image = {
  key: string
  id: number
  size: number
  mime_type: string
  created_at: Date | null
  field_id: number | null
  updated_at: Date | null
  section_id: number | null
}

export type ImageDownloadResult = {
  image: Image
  url: string
}

export type CreateImageResult = {
  image: Image
  upload_url: string
}

export type CreateImageDto = {
  size: number
  file_name: string
  content_type: ContentType
}
