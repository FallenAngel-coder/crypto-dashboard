import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './Input'

const meta = {
  title: 'Atoms/Input',
  component: Input,
  args: { 'aria-label': 'Пошук', placeholder: 'Введіть назву' },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Compact: Story = { args: { density: 'compact' } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Збережене значення' } }
export const Invalid: Story = { args: { 'aria-invalid': true, defaultValue: 'Некоректне значення' } }
