export const UNDERLINE_INPUT_CLASS =
  'h-auto rounded-none border-0 border-b border-gray-300 px-0 py-1.5 text-sm focus-visible:ring-0'

export const RADIO_ITEM_CLASS =
  'shrink-0 cursor-pointer border-gray-400 shadow-none data-[state=checked]:border-indigo-500 data-[state=checked]:text-indigo-500'

export const CHECKBOX_ITEM_CLASS =
  'shrink-0 cursor-pointer border-gray-400 shadow-none data-[state=checked]:border-indigo-500 data-[state=checked]:bg-indigo-500'

export function optionLabelClass(readOnly = false) {
  return `flex items-center gap-2.5 text-sm font-normal text-gray-700 ${readOnly ? 'cursor-default' : 'cursor-pointer'}`
}
