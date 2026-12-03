import type { InputHTMLAttributes, LabelHTMLAttributes, Ref } from 'react'

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  ref?: Ref<HTMLInputElement>
}

export interface RadioWrapProps extends LabelHTMLAttributes<HTMLLabelElement> {
  radioProps?: RadioProps
  ref?: Ref<HTMLLabelElement>
}
