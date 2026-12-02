import type { HTMLAttributes, InputHTMLAttributes, Ref } from 'react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>
}

export interface InputWrapProps extends HTMLAttributes<HTMLDivElement> {
  inputProps?: InputProps
  ref?: Ref<HTMLDivElement>
}
