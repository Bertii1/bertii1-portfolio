import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'accent-green': '#00ff88',
        'accent-blue': '#00aaff',
        'bg-primary': '#0a0a0f',
        'bg-secondary': '#0d0d1a',
        'bg-card': '#0f0f1e',
        'text-muted': '#555555',
        'border-dark': '#1a1a2e',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
