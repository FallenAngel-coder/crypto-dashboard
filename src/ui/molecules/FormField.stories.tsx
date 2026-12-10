import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from '../atoms/Input'
import { FormField } from './FormField'

const meta = {
  title: 'Molecules/FormField',
  component: FormField,
  args: {
    label: 'Назва',
    message: 'Введіть повну назву.',
    children: (field) => <Input {...field} placeholder="Назва" />,
  },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof FormField>

export default meta
type Story = StoryObj<typeof meta>

export const WithHint: Story = {}
export const Invalid: Story = { args: { variant: 'invalid', message: 'Назва обов’язкова.' } }
