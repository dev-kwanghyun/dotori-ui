import type { CheckboxProps, CheckboxWrapProps } from './Checkbox.types'
import { cx } from '../../utils/cx'
import './Checkbox.css'

export function Checkbox({ className, ...rest }: CheckboxProps) {
  return <input type="checkbox" className={cx('dt-checkbox', className)} {...rest} />
}

export function CheckboxWrap({ checkboxProps, className, children, ...rest }: CheckboxWrapProps) {
  return (
    <label className={cx('dt-checkbox-wrap', className)} {...rest}>
      <Checkbox {...checkboxProps} />
      {children}
    </label>
  )
}
