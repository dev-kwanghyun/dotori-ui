import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react'
import { cx } from '../../utils/cx'
import './Button.css'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  /** 로딩 중에는 클릭을 막고 aria-busy를 켠다. */
  loading?: boolean
  fullWidth?: boolean
  /** 라벨 앞에 붙는 아이콘 */
  icon?: ReactNode
  ref?: Ref<HTMLButtonElement>
}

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
