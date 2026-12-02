import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useRef } from 'react'
import { Checkbox, CheckboxWrap } from './Checkbox'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { 'aria-label': '자동 저장' },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Checked: Story = { args: { defaultChecked: true } }

export const Indeterminate: Story = {
  render: function Render(args) {
    const ref = useRef<HTMLInputElement>(null)
    useEffect(() => {
      if (ref.current) ref.current.indeterminate = true
    }, [])
    return <Checkbox {...args} ref={ref} />
  },
}

export const Invalid: Story = { args: { 'aria-invalid': true } }

export const Disabled: Story = { args: { disabled: true, defaultChecked: true } }

export const Wrap: Story = {
  render: ({ 'aria-label': _label, ...args }) => <CheckboxWrap checkboxProps={args}>자동 저장</CheckboxWrap>,
}

export const WrapGroup: Story = {
  render: () => (
    <fieldset style={{ display: 'grid', gap: 8, border: 0, padding: 0 }}>
      <legend>가방에 넣을 아이템</legend>
      <CheckboxWrap checkboxProps={{ defaultChecked: true }}>도토리</CheckboxWrap>
      <CheckboxWrap>나뭇잎 방패</CheckboxWrap>
      <CheckboxWrap checkboxProps={{ disabled: true }}>전설의 검 (잠김)</CheckboxWrap>
    </fieldset>
  ),
}
