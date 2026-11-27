import { useId, type HTMLAttributes, type Ref } from 'react'
import { cx } from '../../utils/cx'
import { PanelTitle, type PanelTitleProps } from './PanelTitle'
import './Panel.css'

export interface PanelWrapProps extends HTMLAttributes<HTMLElement> {
  /** 제목에 넘길 props. 있으면 제목을 그리고 section의 접근성 이름으로 쓴다. */
  titleProps?: PanelTitleProps
  /** 'raised'는 배경색을 페이지 배경으로 바꿔 한 단계 떠 보이게 한다. */
  tone?: 'default' | 'raised'
  ref?: Ref<HTMLElement>
}

/** RPG 대화창 느낌의 컨테이너. 제목은 titleProps로 넘긴다. */
export function PanelWrap({ titleProps, tone = 'default', className, children, ...rest }: PanelWrapProps) {
  const autoId = useId()
  const titleId = titleProps?.id ?? autoId

  return (
    <section
      className={cx('dt-panel', tone === 'raised' && 'dt-panel--raised', className)}
      aria-labelledby={titleProps ? titleId : undefined}
      {...rest}
    >
      {titleProps && <PanelTitle {...titleProps} id={titleId} />}
      {children}
    </section>
  )
}
