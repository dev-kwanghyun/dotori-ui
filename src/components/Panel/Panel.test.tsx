import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Panel } from './Panel'

describe('Panel', () => {
  it('제목이 있으면 그 제목을 이름으로 가진 region이 된다', () => {
    render(<Panel title="퀘스트">도토리 10개를 모으세요</Panel>)
    expect(screen.getByRole('region', { name: '퀘스트' })).toHaveTextContent('도토리 10개를 모으세요')
  })

  it('제목이 없으면 heading을 그리지 않는다', () => {
    render(<Panel>내용</Panel>)
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  })

  it('tone="raised"를 클래스로 반영한다', () => {
    const { container } = render(<Panel tone="raised">내용</Panel>)
    expect(container.firstChild).toHaveClass('dt-panel', 'dt-panel--raised')
  })
})
