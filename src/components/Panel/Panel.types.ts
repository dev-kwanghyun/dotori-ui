import type { HTMLAttributes, ReactNode, Ref } from 'react'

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
