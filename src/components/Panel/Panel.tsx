import { useId, type HTMLAttributes, type ReactNode, type Ref } from 'react'
import { cx } from '../../utils/cx'
import './Panel.css'

export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** 패널 상단 제목. 있으면 section의 접근성 이름이 된다. */
  title?: ReactNode
  /** 'raised'는 배경색을 페이지 배경으로 바꿔 한 단계 떠 보이게 한다. */
  tone?: 'default' | 'raised'
  ref?: Ref<HTMLElement>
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
        <h2 id={titleId} className="dt-panel__title">
          {title}
        </h2>
      )}
      {children}
    </section>
  )
}
