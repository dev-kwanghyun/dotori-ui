import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Checkbox, CheckboxWrap } from './Checkbox'

describe('Checkbox', () => {
  it('props를 그대로 받는 checkbox input이다', async () => {
    const onChange = vi.fn()
    render(<Checkbox aria-label="동의" className="extra" onChange={onChange} />)
    const box = screen.getByRole('checkbox', { name: '동의' })
    expect(box).toHaveAttribute('type', 'checkbox')
    expect(box).toHaveClass('dt-checkbox', 'extra')
    await userEvent.click(box)
    expect(box).toBeChecked()
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('disabled면 눌러도 바뀌지 않는다', async () => {
    render(<Checkbox aria-label="잠김" disabled />)
    const box = screen.getByRole('checkbox')
    await userEvent.click(box)
    expect(box).not.toBeChecked()
  })

  it('ref를 input 요소로 넘긴다', () => {
    let node: HTMLInputElement | null = null
    render(<Checkbox aria-label="x" ref={(el) => void (node = el)} />)
    expect(node).toBeInstanceOf(HTMLInputElement)
  })
})

describe('CheckboxWrap', () => {
  it('checkboxProps는 input으로, 나머지는 label로 간다', () => {
    render(
      <CheckboxWrap data-testid="wrap" className="outer" checkboxProps={{ className: 'inner' }}>
        자동 저장
      </CheckboxWrap>,
    )
    const wrap = screen.getByTestId('wrap')
    expect(wrap.tagName).toBe('LABEL')
    expect(wrap).toHaveClass('dt-checkbox-wrap', 'outer')
    expect(screen.getByRole('checkbox', { name: '자동 저장' })).toHaveClass('dt-checkbox', 'inner')
  })

  it('글자를 눌러도 체크된다', async () => {
    render(<CheckboxWrap>자동 저장</CheckboxWrap>)
    await userEvent.click(screen.getByText('자동 저장'))
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('ref는 label로 간다', () => {
    let node: HTMLLabelElement | null = null
    render(<CheckboxWrap ref={(el) => void (node = el)} />)
    expect(node).toBeInstanceOf(HTMLLabelElement)
  })
})
