import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Radio, RadioWrap } from './Radio'

describe('Radio', () => {
  it('props를 그대로 받는 radio input이다', async () => {
    const onChange = vi.fn()
    render(<Radio aria-label="전사" className="extra" onChange={onChange} />)
    const radio = screen.getByRole('radio', { name: '전사' })
    expect(radio).toHaveAttribute('type', 'radio')
    expect(radio).toHaveClass('dt-radio', 'extra')
    await userEvent.click(radio)
    expect(radio).toBeChecked()
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('같은 name끼리는 하나만 선택된다', async () => {
    render(
      <>
        <Radio aria-label="전사" name="job" />
        <Radio aria-label="마법사" name="job" />
      </>,
    )
    const warrior = screen.getByRole('radio', { name: '전사' })
    const mage = screen.getByRole('radio', { name: '마법사' })
    await userEvent.click(warrior)
    await userEvent.click(mage)
    expect(mage).toBeChecked()
    expect(warrior).not.toBeChecked()
  })

  it('disabled면 눌러도 바뀌지 않는다', async () => {
    render(<Radio aria-label="잠김" disabled />)
    const radio = screen.getByRole('radio')
    await userEvent.click(radio)
    expect(radio).not.toBeChecked()
  })

  it('ref를 input 요소로 넘긴다', () => {
    let node: HTMLInputElement | null = null
    render(<Radio aria-label="x" ref={(el) => void (node = el)} />)
    expect(node).toBeInstanceOf(HTMLInputElement)
  })
})

describe('RadioWrap', () => {
  it('radioProps는 input으로, 나머지는 label로 간다', () => {
    render(
      <RadioWrap data-testid="wrap" className="outer" radioProps={{ className: 'inner' }}>
        전사
      </RadioWrap>,
    )
    const wrap = screen.getByTestId('wrap')
    expect(wrap.tagName).toBe('LABEL')
    expect(wrap).toHaveClass('dt-radio-wrap', 'outer')
    expect(screen.getByRole('radio', { name: '전사' })).toHaveClass('dt-radio', 'inner')
  })

  it('글자를 눌러도 선택된다', async () => {
    render(<RadioWrap>전사</RadioWrap>)
    await userEvent.click(screen.getByText('전사'))
    expect(screen.getByRole('radio')).toBeChecked()
  })

  it('ref는 label로 간다', () => {
    let node: HTMLLabelElement | null = null
    render(<RadioWrap ref={(el) => void (node = el)} />)
    expect(node).toBeInstanceOf(HTMLLabelElement)
  })
})
