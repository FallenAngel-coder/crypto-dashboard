import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusMessage } from './StatusMessage'

const meta = {
  title: 'Molecules/StatusMessage',
  component: StatusMessage,
  args: { children: 'Даних немає.' },
} satisfies Meta<typeof StatusMessage>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = {}
export const Loading: Story = { args: { variant: 'loading', children: 'Завантаження…' } }
export const Error: Story = { args: { variant: 'error', children: 'Не вдалося завантажити дані.' } }
