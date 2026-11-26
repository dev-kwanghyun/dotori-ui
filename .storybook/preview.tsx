import type { Preview } from '@storybook/react-vite'
import { useEffect } from 'react'
import '../src/styles/index.css'

const preview: Preview = {
  globalTypes: {
    theme: {
      description: '라이트/다크 테마',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme as string
      useEffect(() => {
        document.documentElement.dataset.theme = theme
      }, [theme])
      return (
        <div
          style={{
            padding: 24,
            background: 'var(--dt-color-bg)',
            color: 'var(--dt-color-text)',
            fontFamily: 'var(--dt-font-family)',
          }}
        >
          <Story />
        </div>
      )
    },
  ],
  parameters: {
    controls: { matchers: { color: /(background|color)$/i } },
    a11y: { test: 'error' },
  },
}

export default preview
