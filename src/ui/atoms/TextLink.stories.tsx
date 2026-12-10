import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import { TextLink } from './TextLink'

const meta = {
  title: 'Atoms/TextLink',
  component: TextLink,
  args: { to: '/', children: 'На головну' },
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
} satisfies Meta<typeof TextLink>

export default meta
type Story = StoryObj<typeof meta>

export const Inline: Story = {}
export const Standalone: Story = { args: { variant: 'standalone' } }
