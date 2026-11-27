import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Input, InputWrap } from './Input'

describe('Input', () => {
  it('props를 그대로 받는 text input이다', async () => {
    const onChange = vi.fn()
    render(<Input aria-label="이름" placeholder="용사" onChange={onChange} />)
    const input = screen.getByRole('textbox', { name: '이름' })
    expect(input).toHaveAttribute('type', 'text')
    expect(input).toHaveAttribute('placeholder', '용사')
    expect(input).toHaveClass('dt-input')
    await userEvent.type(input, '도토리')
    expect(input).toHaveValue('도토리')
    expect(onChange).toHaveBeenCalledTimes(3)
  })

  it('className을 합치고 type을 바꿀 수 있다', () => {
    render(<Input aria-label="메일" type="email" className="extra" />)
    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveClass('dt-input', 'extra')
  })

  it('ref를 input 요소로 넘긴다', () => {
    let node: HTMLInputElement | null = null
    render(<Input aria-label="x" ref={(el) => void (node = el)} />)
    expect(node).toBeInstanceOf(HTMLInputElement)
  })
})

describe('InputWrap', () => {
  it('inputProps는 input으로, 나머지는 div로 간다', () => {
    const { container } = render(
      <InputWrap data-testid="wrap" className="outer" inputProps={{ 'aria-label': '검색', className: 'inner' }} />,
    )
    const wrap = screen.getByTestId('wrap')
    expect(wrap).toBe(container.firstChild)
    expect(wrap).toHaveClass('dt-input-wrap', 'outer')
    expect(screen.getByRole('textbox', { name: '검색' })).toHaveClass('dt-input', 'inner')
  })

  it('inputProps 없이도 input을 그린다', () => {
    render(<InputWrap />)
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('children은 input 뒤에 놓인다', () => {
    render(
      <InputWrap inputProps={{ 'aria-label': '검색' }}>
        <button type="button">찾기</button>
      </InputWrap>,
    )
    const input = screen.getByRole('textbox')
    const button = screen.getByRole('button', { name: '찾기' })
    expect(input.nextElementSibling).toBe(button)
  })

  it('ref는 div로 간다', () => {
    let node: HTMLDivElement | null = null
    render(<InputWrap ref={(el) => void (node = el)} />)
    expect(node).toBeInstanceOf(HTMLDivElement)
  })
})
