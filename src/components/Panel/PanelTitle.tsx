import type { HTMLAttributes, Ref } from 'react'
import { cx } from '../../utils/cx'
import './Panel.css'

export interface PanelTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  ref?: Ref<HTMLHeadingElement>
}

/** 가장 작은 조각: 패널 제목 <h2>. */
export function PanelTitle({ className, children, ...rest }: PanelTitleProps) {
  return (
    <h2 className={cx('dt-panel__title', className)} {...rest}>
      {children}
    </h2>
  )
}
