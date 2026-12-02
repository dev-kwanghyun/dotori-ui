import { useId } from 'react'
import type { PanelProps, PanelTitleProps } from './Panel.types'
import { cx } from '../../utils/cx'
import './Panel.css'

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
