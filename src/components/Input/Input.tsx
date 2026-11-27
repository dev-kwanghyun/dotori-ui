import type { HTMLAttributes, InputHTMLAttributes, Ref } from 'react'
import { cx } from '../../utils/cx'
import './Input.css'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>
}

export function Input({ type = 'text', className, ...rest }: InputProps) {
  return <input type={type} className={cx('dt-input', className)} {...rest} />
}

export interface InputWrapProps extends HTMLAttributes<HTMLDivElement> {
  inputProps?: InputProps
  ref?: Ref<HTMLDivElement>
}

export function InputWrap({ inputProps, className, children, ...rest }: InputWrapProps) {
  return (
    <div className={cx('dt-input-wrap', className)} {...rest}>
      <Input {...inputProps} />
      {children}
    </div>
  )
}
