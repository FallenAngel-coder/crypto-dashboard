import type { Preview } from '@storybook/react-vite'
import '../src/ui/base.css'
import './preview.css'

const preview = {
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  initialGlobals: { theme: 'light' },
  globalTypes: {
    theme: {
      description: 'Тема компонентів',
      toolbar: {
        title: 'Тема',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Світла' },
          { value: 'dark', title: 'Темна' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, { globals, viewMode }) => (
      <div className="ui-theme story-preview" data-theme={globals.theme} data-view-mode={viewMode}>
        <Story />
      </div>
    ),
  ],
} satisfies Preview

export default preview
