import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'

describe('Button', () => {
  it('라벨을 가진 button으로 렌더링된다', () => {
    render(<Button>시작하기</Button>)
    const button = screen.getByRole('button', { name: '시작하기' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveClass('dt-button', 'dt-button--primary')
  })

  it('클릭하면 onClick이 호출된다', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>공격</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('로딩 중에는 비활성화되고 aria-busy가 켜진다', async () => {
    const onClick = vi.fn()
    render(
      <Button loading onClick={onClick}>
        저장
      </Button>,
    )
    const button = screen.getByRole('button', { name: '저장' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    await userEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('variant, size, fullWidth를 클래스로 반영한다', () => {
    render(
      <Button variant="danger" size="lg" fullWidth>
        삭제
      </Button>,
    )
    expect(screen.getByRole('button')).toHaveClass(
      'dt-button--danger',
      'dt-button--lg',
      'dt-button--full',
    )
  })

  it('ref를 button 요소로 넘긴다', () => {
    let node: HTMLButtonElement | null = null
    render(<Button ref={(el) => void (node = el)}>확인</Button>)
    expect(node).toBeInstanceOf(HTMLButtonElement)
  })
})
