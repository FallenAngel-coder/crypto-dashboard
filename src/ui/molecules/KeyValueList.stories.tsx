import type { Meta, StoryObj } from '@storybook/react-vite'
import { KeyValueList } from './KeyValueList'

const meta = {
  title: 'Molecules/KeyValueList',
  component: KeyValueList,
  args: { items: [{ label: 'Мова', value: 'Українська' }, { label: 'Версія', value: '1.0' }] },
} satisfies Meta<typeof KeyValueList>

export default meta
type Story = StoryObj<typeof meta>

export const Regular: Story = {}
export const Compact: Story = { args: { density: 'compact' } }
