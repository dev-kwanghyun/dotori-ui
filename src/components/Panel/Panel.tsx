import { useId, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { cx } from '../../utils/cx'
import './Panel.css'

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode
  tone?: 'default' | 'raised'
  ref?: Ref<HTMLElement>
}
export interface TitleProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  titleId?: string
  title?:ReactNode
}


function Title({titleId,title ,...rest}:TitleProps){
  return(
    <h2 id={titleId} className="dt-panel__title" {...rest}>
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
      {title && (
        <Title titleId={titleId}>{title}</Title>
      )}
      {children}
    </section>
  )
}
