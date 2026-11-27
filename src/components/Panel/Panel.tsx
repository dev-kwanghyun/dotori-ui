import { useId, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { cx } from '../../utils/cx'
import './Panel.css'

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode
  tone?: 'default' | 'raised'
  ref?: Ref<HTMLElement>
}

export interface PanelTitleProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'title'> {
  titleId?: string
  title?: ReactNode
  ref?: Ref<HTMLHeadingElement>
}

export function PanelTitle({ titleId, title, className, ...rest }: PanelTitleProps) {
  return (
    <h2 id={titleId} className={cx('dt-panel__title', className)} {...rest}>
      {title}
    </h2>
  )
}

export function Panel({ title, tone = 'default', className, children, ...rest }: PanelProps) {
  const titleId = useId()
  return (
    <section
      className={cx('dt-panel', tone === 'raised' && 'dt-panel--raised', className)}
      aria-labelledby={title ? titleId : undefined}
      {...rest}
    >
      {title && <PanelTitle titleId={titleId} title={title} />}
      {children}
    </section>
  )
}
