import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Panel, PanelTitle } from './Panel'

describe('PanelTitle', () => {
  it('title을 h2로 그리고 titleId를 id로 쓴다', () => {
    render(<PanelTitle titleId="t" title="퀘스트" className="extra" />)
    const heading = screen.getByRole('heading', { level: 2, name: '퀘스트' })
    expect(heading).toHaveAttribute('id', 't')
    expect(heading).toHaveClass('dt-panel__title', 'extra')
  })
})

describe('Panel', () => {
  it('title이 있으면 제목을 그리고, 그 제목을 이름으로 가진 region이 된다', () => {
    render(<Panel title="퀘스트">도토리 10개를 모으세요</Panel>)
    expect(screen.getByRole('heading', { name: '퀘스트' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: '퀘스트' })).toHaveTextContent('도토리 10개를 모으세요')
  })

  it('title이 없으면 제목과 aria-labelledby가 없다', () => {
    const { container } = render(<Panel>내용</Panel>)
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(container.firstChild).not.toHaveAttribute('aria-labelledby')
  })

  it('tone과 className을 클래스로 반영한다', () => {
    const { container } = render(
      <Panel tone="raised" className="outer">
        내용
      </Panel>,
    )
    expect(container.firstChild).toHaveClass('dt-panel', 'dt-panel--raised', 'outer')
  })
})
