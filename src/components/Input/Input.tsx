import type { InputProps, InputWrapProps } from './Input.types'
import { cx } from '../../utils/cx'
import './Input.css'

export function Input({ type = 'text', className, ...rest }: InputProps) {
  return <input type={type} className={cx('dt-input', className)} {...rest} />
}

export function InputWrap({ inputProps, className, children, ...rest }: InputWrapProps) {
  return (
    <div className={cx('dt-input-wrap', className)} {...rest}>
      <Input {...inputProps} />
      {children}
    </div>
  )
}
