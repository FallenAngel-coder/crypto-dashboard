import type { Meta, StoryObj } from '@storybook/react-vite'
import { SeriesChart } from './SeriesChart'

const meta = {
  title: 'Organisms/SeriesChart',
  component: SeriesChart,
  args: {
    label: 'Перегляди за місяцями',
    seriesLabel: 'Перегляди',
    data: [
      { label: 'Січень', value: 12 },
      { label: 'Лютий', value: 18 },
      { label: 'Березень', value: 15 },
      { label: 'Квітень', value: 22 },
    ],
    type: 'bar',
  },
  argTypes: { type: { control: 'radio', options: ['bar', 'line'] } },
} satisfies Meta<typeof SeriesChart>

export default meta
type Story = StoryObj<typeof meta>

export const Bar: Story = {}
export const Line: Story = { args: { type: 'line' } }
