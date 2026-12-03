import type { RadioProps, RadioWrapProps } from './Radio.types'
import { cx } from '../../utils/cx'
import './Radio.css'

export function Radio({ className, ...rest }: RadioProps) {
  return <input type="radio" className={cx('dt-radio', className)} {...rest} />
}

export function RadioWrap({ radioProps, className, children, ...rest }: RadioWrapProps) {
  return (
    <label className={cx('dt-radio-wrap', className)} {...rest}>
      <Radio {...radioProps} />
      {children}
    </label>
  )
}
