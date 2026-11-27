import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button'
import { Panel, PanelTitle } from './Panel'

const meta = {
  title: 'Components/Panel',
  component: Panel,
  tags: ['autodocs'],
  args: {
    title: '퀘스트 의뢰',
    children: '숲속 다람쥐가 겨울을 날 도토리 10개를 부탁했다.',
  },
  argTypes: { tone: { control: 'inline-radio', options: ['default', 'raised'] } },
} satisfies Meta<typeof Panel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Raised: Story = { args: { tone: 'raised' } }

export const NoTitle: Story = { args: { title: undefined } }

export const WithActions: Story = {
  render: (args) => (
    <Panel {...args}>
      <p style={{ marginTop: 0 }}>{args.children}</p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
        <Button variant="secondary">거절</Button>
        <Button>수락</Button>
      </div>
    </Panel>
  ),
}

/** PanelTitle은 단독 조각으로도 쓸 수 있다. */
export const TitleOnly: Story = {
  render: () => <PanelTitle title="인벤토리" />,
}
