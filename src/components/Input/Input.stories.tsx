import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button'
import { Input, InputWrap } from './Input'

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: { placeholder: '용사의 이름', 'aria-label': '용사의 이름' },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Invalid: Story = { args: { 'aria-invalid': true, defaultValue: '???' } }

export const Disabled: Story = { args: { disabled: true, defaultValue: '잠긴 슬롯' } }

export const Wrap: Story = {
  render: (args) => <InputWrap inputProps={args} />,
}

export const WrapWithAction: Story = {
  render: (args) => (
    <InputWrap inputProps={{ ...args, placeholder: '아이템 검색', 'aria-label': '아이템 검색' }}>
      <Button size="sm">찾기</Button>
    </InputWrap>
  ),
}

export const WrapInvalid: Story = {
  render: (args) => <InputWrap inputProps={{ ...args, 'aria-invalid': true, defaultValue: '???' }} />,
}
