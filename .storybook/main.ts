import type { StorybookConfig } from '@storybook/react-vite'

const config = {
  stories: ['../src/ui/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/react-vite',
} satisfies StorybookConfig

export default config
