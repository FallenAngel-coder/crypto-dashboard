import type { Meta, StoryObj } from '@storybook/react-vite'
import { Text } from '../atoms/Text'
import { Card } from './Card'

const meta = {
  title: 'Molecules/Card',
  component: Card,
  args: { title: 'Підсумок', children: <Text>Дані за поточний період</Text> },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Flat: Story = {}
export const Raised: Story = { args: { variant: 'raised' } }
