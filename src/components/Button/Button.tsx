import type { ButtonProps } from './Button.types'
import { cx } from '../../utils/cx'
import './Button.css'

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  icon,
  disabled,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        'dt-button',
        `dt-button--${variant}`,
        size !== 'md' && `dt-button--${size}`,
        fullWidth && 'dt-button--full',
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className="dt-button__spinner" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      ) : (
        icon && <span aria-hidden="true">{icon}</span>
      )}
      {children}
    </button>
  )
}
