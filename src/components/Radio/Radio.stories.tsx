import type { Meta, StoryObj } from '@storybook/react-vite'
import { Radio, RadioWrap } from './Radio'

const meta = {
  title: 'Components/Radio',
  component: Radio,
  tags: ['autodocs'],
  args: { 'aria-label': '전사', name: 'job' },
} satisfies Meta<typeof Radio>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Checked: Story = { args: { defaultChecked: true } }

export const Invalid: Story = { args: { 'aria-invalid': true } }

export const Disabled: Story = { args: { disabled: true, defaultChecked: true } }

export const Wrap: Story = {
  render: ({ 'aria-label': _label, ...args }) => <RadioWrap radioProps={args}>전사</RadioWrap>,
}

export const WrapGroup: Story = {
  render: () => (
    <fieldset style={{ display: 'grid', gap: 8, border: 0, padding: 0 }}>
      <legend>직업 선택</legend>
      <RadioWrap radioProps={{ name: 'job-group', value: 'warrior', defaultChecked: true }}>전사</RadioWrap>
      <RadioWrap radioProps={{ name: 'job-group', value: 'mage' }}>마법사</RadioWrap>
      <RadioWrap radioProps={{ name: 'job-group', value: 'hidden', disabled: true }}>??? (잠김)</RadioWrap>
    </fieldset>
  ),
}
