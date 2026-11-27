import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PanelTitle } from './PanelTitle'
import { PanelWrap } from './PanelWrap'

describe('PanelTitle', () => {
  it('h2로 그리고 props를 그대로 받는다', () => {
    render(
      <PanelTitle id="t" className="extra">
        퀘스트
      </PanelTitle>,
    )
    const heading = screen.getByRole('heading', { level: 2, name: '퀘스트' })
    expect(heading).toHaveAttribute('id', 't')
    expect(heading).toHaveClass('dt-panel__title', 'extra')
  })
})

describe('PanelWrap', () => {
  it('titleProps가 있으면 제목을 이름으로 가진 region이 된다', () => {
    render(<PanelWrap titleProps={{ children: '퀘스트' }}>도토리 10개를 모으세요</PanelWrap>)
    expect(screen.getByRole('region', { name: '퀘스트' })).toHaveTextContent('도토리 10개를 모으세요')
  })

  it('titleProps의 id가 있으면 그 id로 연결한다', () => {
    render(<PanelWrap titleProps={{ id: 'quest-title', children: '퀘스트' }} />)
    expect(screen.getByRole('region')).toHaveAttribute('aria-labelledby', 'quest-title')
    expect(screen.getByRole('heading')).toHaveAttribute('id', 'quest-title')
  })

  it('titleProps가 없으면 제목과 aria-labelledby가 없다', () => {
    const { container } = render(<PanelWrap>내용</PanelWrap>)
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(container.firstChild).not.toHaveAttribute('aria-labelledby')
  })

  it('tone과 className을 클래스로 반영한다', () => {
    const { container } = render(
      <PanelWrap tone="raised" className="outer">
        내용
      </PanelWrap>,
    )
    expect(container.firstChild).toHaveClass('dt-panel', 'dt-panel--raised', 'outer')
  })
})
