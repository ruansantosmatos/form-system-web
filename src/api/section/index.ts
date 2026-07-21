import { cloneSection } from './clone'
import { mergeSections } from './merge'
import { cloneField } from './cloneField'
import { createSection } from './create'
import { createField } from './createField'
import { createFieldOption } from './createFieldOption'
import { deleteSection } from './delete'
import { deleteField } from './deleteField'
import { deleteFieldOption } from './deleteFieldOption'
import { getSectionsByFormId } from './getByFormId'
import { getFieldsBySectionId } from './getFieldsBySectionId'
import { getFieldOptions } from './getFieldOptions'
import { updateSections } from './update'
import { updateFields } from './updateFields'
import { updateFieldOption } from './updateFieldOption'
import { getSectionImage } from './getImage'
import { createSectionImage } from './createImage'
import { deleteSectionImage } from './deleteImage'

export const Section = {
  cloneSection,
  mergeSections,
  cloneField,
  createSection,
  createField,
  createFieldOption,
  deleteSection,
  deleteField,
  deleteFieldOption,
  getSectionsByFormId,
  getFieldsBySectionId,
  getFieldOptions,
  updateSections,
  updateFields,
  updateFieldOption,
  getSectionImage,
  createSectionImage,
  deleteSectionImage,
}
