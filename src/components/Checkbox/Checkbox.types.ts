import type { InputHTMLAttributes, LabelHTMLAttributes, Ref } from 'react'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  ref?: Ref<HTMLInputElement>
}

export interface CheckboxWrapProps extends LabelHTMLAttributes<HTMLLabelElement> {
  checkboxProps?: CheckboxProps
  ref?: Ref<HTMLLabelElement>
}
