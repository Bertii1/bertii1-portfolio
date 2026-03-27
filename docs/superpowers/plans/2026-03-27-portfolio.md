# Portfolio bertii1.dev — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Costruire un portfolio personale Next.js 14 con stile hacker/terminale che si aggiorna automaticamente dai repo GitHub pubblici di Bertii1.

**Architecture:** Next.js 14 App Router con ISR (revalidate: 3600s) per fetch automatica GitHub ogni ora. Componenti server per data-fetching, componenti client per animazioni canvas. Deploy su Vercel.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS, React Testing Library, Jest, GitHub API pubblica, Vercel

---

## File Map

```
/
├── app/
│   ├── layout.tsx                    → layout globale: nav + Particles
│   ├── page.tsx                      → pagina principale (server component, fetch GH)
│   └── globals.css                   → CSS vars, base styles, scanlines, glitch, terminal
├── components/
│   ├── Hero/
│   │   ├── Hero.tsx                  → sezione hero con finestra terminale
│   │   ├── MatrixRain.tsx            → canvas matrix rain (client)
│   │   ├── Typewriter.tsx            → componente typewriter (client)
│   │   └── useTypewriter.ts          → hook typewriter logic
│   ├── About/
│   │   ├── About.tsx                 → sezione about con stats GitHub
│   │   └── GlitchText.tsx            → span con glitch effect CSS (client)
│   ├── Projects/
│   │   ├── Projects.tsx              → sezione progetti con filtri (client)
│   │   ├── ProjectCard.tsx           → card singolo repo
│   │   └── FilterBar.tsx             → barra filtri per linguaggio
│   ├── Skills/
│   │   └── Skills.tsx                → sezione skill badges
│   ├── Contact/
│   │   └── Contact.tsx               → sezione contatti
│   └── shared/
│       ├── Particles.tsx             → canvas particelle interattive (client)
│       └── ScrollReveal.tsx          → wrapper fade-in allo scroll (client)
├── lib/
│   ├── github.ts                     → fetch GitHub API con ISR
│   └── types.ts                      → TypeScript types
├── __tests__/
│   ├── lib/github.test.ts
│   ├── components/About.test.tsx
│   ├── components/ProjectCard.test.tsx
│   ├── components/FilterBar.test.tsx
│   ├── components/Skills.test.tsx
│   └── components/GlitchText.test.tsx
├── jest.config.ts
├── jest.setup.ts
├── next.config.ts
└── tailwind.config.ts
```

---

## Task 1: Inizializzazione progetto

**Files:**
- Create: `package.json` (via create-next-app)
- Create: `jest.config.ts`
- Create: `jest.setup.ts`
- Create: `tailwind.config.ts`
- Create: `next.config.ts`

- [ ] **Step 1.1: Scaffold Next.js**

Nella directory `/home/filippo/Progetti/miei/Portfolio`:
```bash
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir=false \
  --import-alias="@/*" \
  --no-turbopack
```

Rispondere `No` a tutte le domande opzionali.

- [ ] **Step 1.2: Installa dipendenze di test**

```bash
npm install -D jest @testing-library/react @testing-library/jest-dom \
  @testing-library/user-event jest-environment-jsdom @types/jest \
  ts-jest
```

- [ ] **Step 1.3: Crea `jest.config.ts`**

```typescript
import type { Config } from 'jest'
import nextJest from 'next/jest'

const createJestConfig = nextJest({ dir: './' })

const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
}

export default createJestConfig(config)
```

- [ ] **Step 1.4: Crea `jest.setup.ts`**

```typescript
import '@testing-library/jest-dom'
```

- [ ] **Step 1.5: Aggiorna `package.json` — aggiungi script test**

Nella sezione `"scripts"` di `package.json`, aggiungi:
```json
"test": "jest",
"test:watch": "jest --watch",
"test:coverage": "jest --coverage"
```

- [ ] **Step 1.6: Aggiorna `tailwind.config.ts`**

Sostituisci il contenuto con:
```typescript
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
```

- [ ] **Step 1.7: Aggiorna `next.config.ts`**

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    domains: ['avatars.githubusercontent.com'],
  },
}

export default nextConfig
```

- [ ] **Step 1.8: Verifica che il progetto si avvii**

```bash
npm run dev
```
Expected: `ready on http://localhost:3000`

- [ ] **Step 1.9: Commit**

```bash
git init
git add .
git commit -m "chore: inizializzazione Next.js 14 con TypeScript, Tailwind e Jest"
```

---

## Task 2: TypeScript types

**Files:**
- Create: `lib/types.ts`

- [ ] **Step 2.1: Crea `lib/types.ts`**

```typescript
export interface GHUser {
  login: string
  name: string
  avatar_url: string
  bio: string | null
  public_repos: number
  followers: number
  hireable: boolean | null
  location: string | null
}

export interface GHRepo {
  id: number
  name: string
  description: string | null
  language: string | null
  stargazers_count: number
  html_url: string
  updated_at: string
  fork: boolean
  topics: string[]
}
```

- [ ] **Step 2.2: Commit**

```bash
git add lib/types.ts
git commit -m "feat: aggiunti TypeScript types per GitHub API"
```

---

## Task 3: GitHub API lib (TDD)

**Files:**
- Create: `lib/github.ts`
- Create: `__tests__/lib/github.test.ts`

- [ ] **Step 3.1: Scrivi il test (RED)**

Crea `__tests__/lib/github.test.ts`:
```typescript
import { getUser, getRepos } from '@/lib/github'

const mockUser = {
  login: 'Bertii1',
  name: 'Filippo Berti',
  avatar_url: 'https://avatars.githubusercontent.com/u/182600891?v=4',
  bio: null,
  public_repos: 22,
  followers: 12,
  hireable: true,
  location: 'collepepe',
}

const mockRepos = [
  { id: 1, name: 'Classeviva-Wrapper-API', description: null, language: 'JavaScript',
    stargazers_count: 1, html_url: 'https://github.com/Bertii1/Classeviva-Wrapper-API',
    updated_at: '2026-02-20T00:00:00Z', fork: false, topics: [] },
  { id: 2, name: 'forked-repo', description: null, language: 'Python',
    stargazers_count: 0, html_url: 'https://github.com/Bertii1/forked-repo',
    updated_at: '2026-01-01T00:00:00Z', fork: true, topics: [] },
]

beforeEach(() => {
  global.fetch = jest.fn()
})

afterEach(() => {
  jest.resetAllMocks()
})

describe('getUser', () => {
  it('fetches and returns GitHub user', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockUser,
    })

    const user = await getUser()

    expect(fetch).toHaveBeenCalledWith(
      'https://api.github.com/users/Bertii1',
      expect.objectContaining({ next: { revalidate: 3600 } })
    )
    expect(user.login).toBe('Bertii1')
    expect(user.public_repos).toBe(22)
  })

  it('throws on non-ok response', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false })
    await expect(getUser()).rejects.toThrow('Failed to fetch GitHub user')
  })
})

describe('getRepos', () => {
  it('fetches repos and filters out forks', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockRepos,
    })

    const repos = await getRepos()

    expect(repos).toHaveLength(1)
    expect(repos[0].name).toBe('Classeviva-Wrapper-API')
    expect(repos.every(r => !r.fork)).toBe(true)
  })

  it('throws on non-ok response', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false })
    await expect(getRepos()).rejects.toThrow('Failed to fetch GitHub repos')
  })
})
```

- [ ] **Step 3.2: Esegui il test — deve fallire**

```bash
npm test -- --testPathPattern=lib/github
```
Expected: FAIL — `Cannot find module '@/lib/github'`

- [ ] **Step 3.3: Implementa `lib/github.ts`**

```typescript
import type { GHUser, GHRepo } from './types'

const BASE = 'https://api.github.com'
const USERNAME = 'Bertii1'

export async function getUser(): Promise<GHUser> {
  const res = await fetch(`${BASE}/users/${USERNAME}`, {
    next: { revalidate: 3600 },
    headers: { Accept: 'application/vnd.github.v3+json' },
  })
  if (!res.ok) throw new Error('Failed to fetch GitHub user')
  return res.json()
}

export async function getRepos(): Promise<GHRepo[]> {
  const res = await fetch(
    `${BASE}/users/${USERNAME}/repos?per_page=100&sort=updated`,
    {
      next: { revalidate: 3600 },
      headers: { Accept: 'application/vnd.github.v3+json' },
    }
  )
  if (!res.ok) throw new Error('Failed to fetch GitHub repos')
  const repos: GHRepo[] = await res.json()
  return repos.filter(r => !r.fork)
}
```

- [ ] **Step 3.4: Esegui il test — deve passare**

```bash
npm test -- --testPathPattern=lib/github
```
Expected: PASS (4 tests)

- [ ] **Step 3.5: Commit**

```bash
git add lib/github.ts __tests__/lib/github.test.ts
git commit -m "feat: GitHub API lib con ISR e test"
```

---

## Task 4: CSS globale

**Files:**
- Modify: `app/globals.css`

- [ ] **Step 4.1: Sostituisci `app/globals.css`**

```css
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg-primary: #0a0a0f;
  --bg-secondary: #0d0d1a;
  --bg-card: #0f0f1e;
  --accent-green: #00ff88;
  --accent-blue: #00aaff;
  --text-primary: #cccccc;
  --text-muted: #555555;
  --border: #1a1a2e;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: 'JetBrains Mono', 'Courier New', monospace;
  overflow-x: hidden;
}

/* CRT Scanlines overlay */
body::after {
  content: '';
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 255, 136, 0.012) 2px,
    rgba(0, 255, 136, 0.012) 4px
  );
  pointer-events: none;
  z-index: 9999;
}

/* Glitch effect */
.glitch {
  position: relative;
  color: #fff;
  display: inline-block;
}

.glitch::before,
.glitch::after {
  content: attr(data-text);
  position: absolute;
  top: 0; left: 0;
  width: 100%;
  height: 100%;
}

.glitch::before {
  color: var(--accent-green);
  animation: glitch-1 4s infinite;
  clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
}

.glitch::after {
  color: var(--accent-blue);
  animation: glitch-2 4s infinite;
  clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
}

@keyframes glitch-1 {
  0%, 88%, 100% { transform: translate(0); }
  90% { transform: translate(-3px, 1px); }
  92% { transform: translate(3px, -1px); }
  94% { transform: translate(-2px, 2px); }
  96% { transform: translate(0); }
}

@keyframes glitch-2 {
  0%, 88%, 100% { transform: translate(0); }
  90% { transform: translate(3px, -1px); }
  92% { transform: translate(-3px, 1px); }
  94% { transform: translate(2px, -2px); }
  96% { transform: translate(0); }
}

/* Terminal window */
.terminal-window {
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 0 40px rgba(0, 255, 136, 0.1);
}

.terminal-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #0d0d1a;
  border-bottom: 1px solid var(--border);
}

.terminal-header .dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.terminal-header .dot.red   { background: #ff5f57; }
.terminal-header .dot.yellow { background: #febc2e; }
.terminal-header .dot.green  { background: #28c840; }

.terminal-title {
  margin-left: 8px;
  color: var(--text-muted);
  font-size: 12px;
}

.terminal-body {
  padding: 20px;
  min-height: 200px;
}

.terminal-line {
  font-size: 14px;
  line-height: 1.8;
}

.terminal-line.command { color: var(--accent-green); }
.terminal-line.output  { color: var(--text-primary); }

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.cursor {
  display: inline-block;
  color: var(--accent-green);
  animation: blink 1s infinite;
  margin-left: 2px;
}

/* Navigation */
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 32px;
  background: rgba(10, 10, 15, 0.8);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border);
}

.nav-logo {
  color: var(--accent-green);
  font-size: 18px;
  font-weight: 700;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 24px;
}

.nav-links a {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 13px;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: var(--accent-green);
}

/* Buttons */
.btn-primary {
  display: inline-block;
  padding: 10px 24px;
  border: 1px solid var(--accent-green);
  color: var(--accent-green);
  text-decoration: none;
  font-size: 13px;
  transition: background 0.2s, color 0.2s;
}

.btn-primary:hover {
  background: var(--accent-green);
  color: var(--bg-primary);
}

.btn-secondary {
  display: inline-block;
  padding: 10px 24px;
  border: 1px solid var(--border);
  color: var(--text-muted);
  text-decoration: none;
  font-size: 13px;
  transition: border-color 0.2s, color 0.2s;
}

.btn-secondary:hover {
  border-color: var(--text-muted);
  color: var(--text-primary);
}

/* Section titles */
.section-title {
  font-size: 28px;
  color: var(--accent-green);
  margin-bottom: 32px;
  font-weight: 700;
}

/* Stat cards */
.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.stat-value {
  font-size: 36px;
  font-weight: 700;
  color: var(--accent-green);
}

.stat-label {
  font-size: 12px;
  color: var(--text-muted);
}

.hireable-badge {
  display: inline-block;
  color: var(--accent-green);
  font-size: 13px;
  padding: 6px 12px;
  border: 1px solid rgba(0, 255, 136, 0.3);
  background: rgba(0, 255, 136, 0.05);
}

/* Project cards */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
  margin-top: 24px;
}

.project-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.project-card:hover {
  border-color: rgba(0, 255, 136, 0.4);
  box-shadow: 0 0 16px rgba(0, 255, 136, 0.05);
}

.project-name {
  color: #fff;
  font-size: 15px;
  font-weight: 600;
}

.project-desc {
  color: var(--text-muted);
  font-size: 12px;
  line-height: 1.6;
  flex: 1;
}

.project-footer {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
  font-size: 11px;
  flex-wrap: wrap;
}

.project-lang {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--text-primary);
}

.lang-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

.project-stars { color: var(--text-muted); }
.project-date  { color: var(--text-muted); }

.project-link {
  margin-left: auto;
  color: var(--accent-blue);
  text-decoration: none;
  transition: color 0.2s;
}

.project-link:hover { color: #fff; }

/* Filter bar */
.filter-bar {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.filter-btn {
  padding: 6px 14px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text-muted);
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-btn:hover {
  border-color: var(--accent-green);
  color: var(--accent-green);
}

.filter-btn.active {
  border-color: var(--accent-green);
  color: var(--accent-green);
  background: rgba(0, 255, 136, 0.08);
}

/* Skills */
.skills-category {
  margin-bottom: 24px;
}

.skills-category-title {
  color: var(--text-muted);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

.skills-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-badge {
  padding: 6px 14px;
  border: 1px solid var(--border);
  color: var(--text-primary);
  font-size: 12px;
  background: var(--bg-card);
  transition: border-color 0.2s, color 0.2s;
}

.skill-badge:hover {
  border-color: var(--accent-green);
  color: var(--accent-green);
}

/* Contact */
.contact-links {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
}

.contact-link {
  color: var(--accent-blue);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.contact-link:hover { color: #fff; }

/* Scroll reveal */
.scroll-reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.scroll-reveal.revealed {
  opacity: 1;
  transform: translateY(0);
}

/* Text glow */
.text-glow {
  text-shadow: 0 0 8px rgba(0, 255, 136, 0.6);
}
```

- [ ] **Step 4.2: Commit**

```bash
git add app/globals.css
git commit -m "feat: CSS globale con palette hacker, scanlines, glitch e stili terminale"
```

---

## Task 5: ScrollReveal (TDD) + Particles

**Files:**
- Create: `components/shared/ScrollReveal.tsx`
- Create: `components/shared/Particles.tsx`
- Create: `__tests__/components/ScrollReveal.test.tsx`

- [ ] **Step 5.1: Scrivi test ScrollReveal (RED)**

Crea `__tests__/components/ScrollReveal.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { ScrollReveal } from '@/components/shared/ScrollReveal'

// Mock IntersectionObserver
const mockObserve = jest.fn()
const mockDisconnect = jest.fn()

beforeEach(() => {
  global.IntersectionObserver = jest.fn().mockImplementation((callback) => ({
    observe: mockObserve,
    disconnect: mockDisconnect,
  }))
})

afterEach(() => {
  jest.clearAllMocks()
})

describe('ScrollReveal', () => {
  it('renders children', () => {
    render(<ScrollReveal><p>test content</p></ScrollReveal>)
    expect(screen.getByText('test content')).toBeInTheDocument()
  })

  it('applies scroll-reveal class', () => {
    render(<ScrollReveal><p>content</p></ScrollReveal>)
    const wrapper = screen.getByText('content').parentElement
    expect(wrapper).toHaveClass('scroll-reveal')
  })

  it('creates IntersectionObserver on mount', () => {
    render(<ScrollReveal><p>content</p></ScrollReveal>)
    expect(global.IntersectionObserver).toHaveBeenCalledTimes(1)
    expect(mockObserve).toHaveBeenCalledTimes(1)
  })

  it('accepts additional className', () => {
    render(<ScrollReveal className="extra-class"><p>content</p></ScrollReveal>)
    const wrapper = screen.getByText('content').parentElement
    expect(wrapper).toHaveClass('extra-class')
  })
})
```

- [ ] **Step 5.2: Esegui il test — deve fallire**

```bash
npm test -- --testPathPattern=ScrollReveal
```
Expected: FAIL — `Cannot find module '@/components/shared/ScrollReveal'`

- [ ] **Step 5.3: Implementa `components/shared/ScrollReveal.tsx`**

```tsx
'use client'
import { useEffect, useRef, ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function ScrollReveal({ children, className, delay = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('revealed'), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div ref={ref} className={`scroll-reveal${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  )
}
```

- [ ] **Step 5.4: Esegui il test — deve passare**

```bash
npm test -- --testPathPattern=ScrollReveal
```
Expected: PASS (4 tests)

- [ ] **Step 5.5: Crea `components/shared/Particles.tsx`**

(Non testato: dipende da canvas API del browser)

```tsx
'use client'
import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
}

export function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -999, y: -999 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    const particles: Particle[] = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }))

    let rafId: number

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        // Mouse repulsion
        const mdx = p.x - mouseRef.current.x
        const mdy = p.y - mouseRef.current.y
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy)
        if (mdist < 100 && mdist > 0) {
          p.vx += (mdx / mdist) * 0.06
          p.vy += (mdy / mdist) * 0.06
        }

        // Clamp velocity
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > 1.5) { p.vx = (p.vx / speed) * 1.5; p.vy = (p.vy / speed) * 1.5 }

        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(0, 255, 136, 0.35)'
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 110) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(0, 255, 136, ${0.08 * (1 - dist / 110)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      rafId = requestAnimationFrame(draw)
    }

    draw()

    const onMouse = (e: MouseEvent) => { mouseRef.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  )
}
```

- [ ] **Step 5.6: Commit**

```bash
git add components/shared/ __tests__/components/ScrollReveal.test.tsx
git commit -m "feat: ScrollReveal con test e Particles canvas"
```

---

## Task 6: Hero — MatrixRain + Typewriter + Hero

**Files:**
- Create: `components/Hero/useTypewriter.ts`
- Create: `components/Hero/Typewriter.tsx`
- Create: `components/Hero/MatrixRain.tsx`
- Create: `components/Hero/Hero.tsx`

- [ ] **Step 6.1: Crea `components/Hero/useTypewriter.ts`**

```typescript
import { useState, useEffect } from 'react'

export interface TerminalLine {
  text: string
  type: 'command' | 'output'
}

interface TypewriterState {
  displayed: TerminalLine[]
  currentText: string
  currentLineType: 'command' | 'output' | undefined
  done: boolean
}

export function useTypewriter(lines: TerminalLine[], speed = 55): TypewriterState {
  const [displayed, setDisplayed] = useState<TerminalLine[]>([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (currentLine >= lines.length) {
      setDone(true)
      return
    }
    const line = lines[currentLine]
    if (currentChar < line.text.length) {
      const delay = line.type === 'command' ? speed : speed / 2
      const t = setTimeout(() => setCurrentChar(c => c + 1), delay)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setDisplayed(d => [...d, line])
        setCurrentLine(l => l + 1)
        setCurrentChar(0)
      }, 350)
      return () => clearTimeout(t)
    }
  }, [currentLine, currentChar, lines, speed])

  return {
    displayed,
    currentText: currentLine < lines.length ? lines[currentLine].text.slice(0, currentChar) : '',
    currentLineType: lines[currentLine]?.type,
    done,
  }
}
```

- [ ] **Step 6.2: Crea `components/Hero/Typewriter.tsx`**

```tsx
'use client'
import { useTypewriter, TerminalLine } from './useTypewriter'

const LINES: TerminalLine[] = [
  { text: '$ whoami',                                             type: 'command' },
  { text: '> filippo_berti — developer',                         type: 'output'  },
  { text: '$ ls projects/',                                      type: 'command' },
  { text: '> classeviva/ blockchain/ balistica/ cybersec/ mqtt/', type: 'output'  },
  { text: '$ cat skills.txt',                                    type: 'command' },
  { text: '> JS · Java · Python · PHP · Docker · MQTT',          type: 'output'  },
]

export function Typewriter() {
  const { displayed, currentText, currentLineType, done } = useTypewriter(LINES)

  return (
    <div className="typewriter" aria-label="terminal output">
      {displayed.map((line, i) => (
        <div key={i} className={`terminal-line ${line.type}`}>
          {line.text}
        </div>
      ))}
      {!done && (
        <div className={`terminal-line ${currentLineType ?? 'command'}`}>
          {currentText}
          <span className="cursor" aria-hidden="true">█</span>
        </div>
      )}
      {done && <span className="cursor" aria-hidden="true">█</span>}
    </div>
  )
}
```

- [ ] **Step 6.3: Crea `components/Hero/MatrixRain.tsx`**

```tsx
'use client'
import { useEffect, useRef } from 'react'

const CHARS = 'アイウエオカキクケコサシスセソ0123456789ABCDEF'

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    const cols = Math.floor(canvas.width / 14)
    const drops = Array<number>(cols).fill(1)
    let intervalId: ReturnType<typeof setInterval>

    const draw = () => {
      ctx.fillStyle = 'rgba(10, 10, 15, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#00ff88'
      ctx.font = '14px monospace'

      drops.forEach((y, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)]
        ctx.fillText(char, i * 14, y * 14)
        if (y * 14 > canvas.height && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      })
    }

    intervalId = setInterval(draw, 50)
    window.addEventListener('resize', resize)

    return () => {
      clearInterval(intervalId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0"
      style={{ opacity: 0.25 }}
      aria-hidden="true"
    />
  )
}
```

- [ ] **Step 6.4: Crea `components/Hero/Hero.tsx`**

```tsx
import dynamic from 'next/dynamic'
import { Typewriter } from './Typewriter'

const MatrixRain = dynamic(
  () => import('./MatrixRain').then(m => m.MatrixRain),
  { ssr: false }
)

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <MatrixRain />
      <div className="relative w-full max-w-2xl mx-auto px-4" style={{ zIndex: 2 }}>
        <div className="terminal-window">
          <div className="terminal-header">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
            <span className="terminal-title">~/portfolio — bertii1</span>
          </div>
          <div className="terminal-body">
            <Typewriter />
          </div>
        </div>
        <div className="mt-8 flex gap-4">
          <a href="#projects" className="btn-primary">./projects</a>
          <a href="#about" className="btn-secondary">./about</a>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 6.5: Commit**

```bash
git add components/Hero/
git commit -m "feat: Hero section con terminale animato, typewriter e MatrixRain"
```

---

## Task 7: About — GlitchText (TDD) + About (TDD)

**Files:**
- Create: `components/About/GlitchText.tsx`
- Create: `components/About/About.tsx`
- Create: `__tests__/components/GlitchText.test.tsx`
- Create: `__tests__/components/About.test.tsx`

- [ ] **Step 7.1: Scrivi test GlitchText (RED)**

Crea `__tests__/components/GlitchText.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { GlitchText } from '@/components/About/GlitchText'

describe('GlitchText', () => {
  it('renders the text', () => {
    render(<GlitchText text="FILIPPO BERTI" />)
    expect(screen.getByText('FILIPPO BERTI')).toBeInTheDocument()
  })

  it('sets data-text attribute for CSS pseudo-elements', () => {
    render(<GlitchText text="FILIPPO BERTI" />)
    const el = screen.getByText('FILIPPO BERTI')
    expect(el).toHaveAttribute('data-text', 'FILIPPO BERTI')
  })

  it('applies glitch CSS class', () => {
    render(<GlitchText text="FILIPPO BERTI" />)
    expect(screen.getByText('FILIPPO BERTI')).toHaveClass('glitch')
  })

  it('accepts additional className', () => {
    render(<GlitchText text="test" className="text-4xl" />)
    expect(screen.getByText('test')).toHaveClass('text-4xl')
  })
})
```

- [ ] **Step 7.2: Esegui il test — deve fallire**

```bash
npm test -- --testPathPattern=GlitchText
```
Expected: FAIL — `Cannot find module '@/components/About/GlitchText'`

- [ ] **Step 7.3: Implementa `components/About/GlitchText.tsx`**

```tsx
interface GlitchTextProps {
  text: string
  className?: string
}

export function GlitchText({ text, className }: GlitchTextProps) {
  return (
    <span
      className={`glitch${className ? ` ${className}` : ''}`}
      data-text={text}
    >
      {text}
    </span>
  )
}
```

- [ ] **Step 7.4: Esegui il test — deve passare**

```bash
npm test -- --testPathPattern=GlitchText
```
Expected: PASS (4 tests)

- [ ] **Step 7.5: Scrivi test About (RED)**

Crea `__tests__/components/About.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { About } from '@/components/About/About'
import type { GHUser, GHRepo } from '@/lib/types'

const mockUser: GHUser = {
  login: 'Bertii1',
  name: 'Filippo Berti',
  avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4',
  bio: null,
  public_repos: 22,
  followers: 12,
  hireable: true,
  location: 'collepepe',
}

const mockRepos: GHRepo[] = [
  { id: 1, name: 'repo-js', description: null, language: 'JavaScript',
    stargazers_count: 0, html_url: '#', updated_at: '2026-01-01T00:00:00Z', fork: false, topics: [] },
  { id: 2, name: 'repo-java', description: null, language: 'Java',
    stargazers_count: 0, html_url: '#', updated_at: '2026-01-01T00:00:00Z', fork: false, topics: [] },
]

describe('About', () => {
  it('mostra numero repo pubblici', () => {
    render(<About user={mockUser} repos={mockRepos} />)
    expect(screen.getByText('22')).toBeInTheDocument()
  })

  it('mostra numero followers', () => {
    render(<About user={mockUser} repos={mockRepos} />)
    expect(screen.getByText('12')).toBeInTheDocument()
  })

  it('mostra numero lingue uniche dai repo', () => {
    render(<About user={mockUser} repos={mockRepos} />)
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('mostra badge hireable quando hireable è true', () => {
    render(<About user={mockUser} repos={mockRepos} />)
    expect(screen.getByText(/available for opportunities/)).toBeInTheDocument()
  })

  it('non mostra badge hireable quando hireable è false', () => {
    render(<About user={{ ...mockUser, hireable: false }} repos={mockRepos} />)
    expect(screen.queryByText(/available for opportunities/)).not.toBeInTheDocument()
  })
})
```

- [ ] **Step 7.6: Esegui il test — deve fallire**

```bash
npm test -- --testPathPattern=About
```
Expected: FAIL

- [ ] **Step 7.7: Implementa `components/About/About.tsx`**

```tsx
import type { GHUser, GHRepo } from '@/lib/types'
import { GlitchText } from './GlitchText'
import { ScrollReveal } from '@/components/shared/ScrollReveal'

interface AboutProps {
  user: GHUser
  repos: GHRepo[]
}

export function About({ user, repos }: AboutProps) {
  const languages = [...new Set(repos.map(r => r.language).filter(Boolean))]

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="section-title">./about</h2>
          <GlitchText
            text="FILIPPO BERTI"
            className="text-4xl font-bold block mb-12"
          />
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="stat-card">
              <span className="stat-value">{user.public_repos}</span>
              <span className="stat-label">repositories</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{user.followers}</span>
              <span className="stat-label">followers</span>
            </div>
            <div className="stat-card">
              <span className="stat-value">{languages.length}</span>
              <span className="stat-label">languages</span>
            </div>
          </div>
        </ScrollReveal>
        {user.hireable && (
          <ScrollReveal delay={200}>
            <span className="hireable-badge">● available for opportunities</span>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}
```

- [ ] **Step 7.8: Esegui i test — devono passare**

```bash
npm test -- --testPathPattern="GlitchText|About"
```
Expected: PASS (9 tests totali)

- [ ] **Step 7.9: Commit**

```bash
git add components/About/ __tests__/components/GlitchText.test.tsx __tests__/components/About.test.tsx
git commit -m "feat: About section con GlitchText, stats GitHub e test"
```

---

## Task 8: Projects — ProjectCard (TDD) + FilterBar (TDD) + Projects

**Files:**
- Create: `components/Projects/ProjectCard.tsx`
- Create: `components/Projects/FilterBar.tsx`
- Create: `components/Projects/Projects.tsx`
- Create: `__tests__/components/ProjectCard.test.tsx`
- Create: `__tests__/components/FilterBar.test.tsx`

- [ ] **Step 8.1: Scrivi test ProjectCard (RED)**

Crea `__tests__/components/ProjectCard.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { ProjectCard } from '@/components/Projects/ProjectCard'
import type { GHRepo } from '@/lib/types'

const mockRepo: GHRepo = {
  id: 1,
  name: 'Classeviva-Wrapper-API',
  description: 'Wrapper per API Classeviva',
  language: 'JavaScript',
  stargazers_count: 1,
  html_url: 'https://github.com/Bertii1/Classeviva-Wrapper-API',
  updated_at: '2026-02-20T00:00:00Z',
  fork: false,
  topics: [],
}

describe('ProjectCard', () => {
  it('mostra il nome del repo', () => {
    render(<ProjectCard repo={mockRepo} />)
    expect(screen.getByText('Classeviva-Wrapper-API')).toBeInTheDocument()
  })

  it('mostra la descrizione', () => {
    render(<ProjectCard repo={mockRepo} />)
    expect(screen.getByText('Wrapper per API Classeviva')).toBeInTheDocument()
  })

  it('mostra "No description" se description è null', () => {
    render(<ProjectCard repo={{ ...mockRepo, description: null }} />)
    expect(screen.getByText('No description')).toBeInTheDocument()
  })

  it('mostra il linguaggio', () => {
    render(<ProjectCard repo={mockRepo} />)
    expect(screen.getByText('JavaScript')).toBeInTheDocument()
  })

  it('mostra le stelle', () => {
    render(<ProjectCard repo={mockRepo} />)
    expect(screen.getByText('★ 1')).toBeInTheDocument()
  })

  it('link al repo GitHub con target _blank', () => {
    render(<ProjectCard repo={mockRepo} />)
    const link = screen.getByRole('link', { name: /GitHub/i })
    expect(link).toHaveAttribute('href', 'https://github.com/Bertii1/Classeviva-Wrapper-API')
    expect(link).toHaveAttribute('target', '_blank')
  })
})
```

- [ ] **Step 8.2: Esegui il test — deve fallire**

```bash
npm test -- --testPathPattern=ProjectCard
```
Expected: FAIL

- [ ] **Step 8.3: Implementa `components/Projects/ProjectCard.tsx`**

```tsx
import type { GHRepo } from '@/lib/types'

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Java:       '#b07219',
  Python:     '#3572A5',
  PHP:        '#4F5D95',
  HTML:       '#e34c26',
  CSS:        '#563d7c',
}

interface ProjectCardProps {
  repo: GHRepo
}

export function ProjectCard({ repo }: ProjectCardProps) {
  const color = repo.language ? (LANG_COLORS[repo.language] ?? '#888888') : '#888888'
  const date = new Date(repo.updated_at).toLocaleDateString('it-IT', {
    year: 'numeric',
    month: 'short',
  })

  return (
    <div className="project-card">
      <h3 className="project-name">{repo.name}</h3>
      <p className="project-desc">{repo.description ?? 'No description'}</p>
      <div className="project-footer">
        {repo.language && (
          <span className="project-lang">
            <span className="lang-dot" style={{ background: color }} />
            {repo.language}
          </span>
        )}
        <span className="project-stars">★ {repo.stargazers_count}</span>
        <span className="project-date">{date}</span>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          GitHub →
        </a>
      </div>
    </div>
  )
}
```

- [ ] **Step 8.4: Esegui il test — deve passare**

```bash
npm test -- --testPathPattern=ProjectCard
```
Expected: PASS (6 tests)

- [ ] **Step 8.5: Scrivi test FilterBar (RED)**

Crea `__tests__/components/FilterBar.test.tsx`:
```tsx
import { render, screen, fireEvent } from '@testing-library/react'
import { FilterBar } from '@/components/Projects/FilterBar'

describe('FilterBar', () => {
  const languages = ['JavaScript', 'Java', 'Python']
  const onChange = jest.fn()

  beforeEach(() => onChange.mockClear())

  it('mostra il pulsante All', () => {
    render(<FilterBar languages={languages} selected="All" onChange={onChange} />)
    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument()
  })

  it('mostra un pulsante per ogni linguaggio', () => {
    render(<FilterBar languages={languages} selected="All" onChange={onChange} />)
    expect(screen.getByRole('button', { name: 'JavaScript' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Java' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Python' })).toBeInTheDocument()
  })

  it('applica classe active al filtro selezionato', () => {
    render(<FilterBar languages={languages} selected="Java" onChange={onChange} />)
    expect(screen.getByRole('button', { name: 'Java' })).toHaveClass('active')
    expect(screen.getByRole('button', { name: 'All' })).not.toHaveClass('active')
  })

  it('chiama onChange con "All" al click su All', () => {
    render(<FilterBar languages={languages} selected="Java" onChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: 'All' }))
    expect(onChange).toHaveBeenCalledWith('All')
  })

  it('chiama onChange con il linguaggio al click', () => {
    render(<FilterBar languages={languages} selected="All" onChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: 'Python' }))
    expect(onChange).toHaveBeenCalledWith('Python')
  })
})
```

- [ ] **Step 8.6: Esegui il test — deve fallire**

```bash
npm test -- --testPathPattern=FilterBar
```
Expected: FAIL

- [ ] **Step 8.7: Implementa `components/Projects/FilterBar.tsx`**

```tsx
'use client'

interface FilterBarProps {
  languages: string[]
  selected: string
  onChange: (lang: string) => void
}

export function FilterBar({ languages, selected, onChange }: FilterBarProps) {
  return (
    <div className="filter-bar">
      <button
        className={`filter-btn${selected === 'All' ? ' active' : ''}`}
        onClick={() => onChange('All')}
      >
        All
      </button>
      {languages.map(lang => (
        <button
          key={lang}
          className={`filter-btn${selected === lang ? ' active' : ''}`}
          onClick={() => onChange(lang)}
        >
          {lang}
        </button>
      ))}
    </div>
  )
}
```

- [ ] **Step 8.8: Esegui il test — deve passare**

```bash
npm test -- --testPathPattern=FilterBar
```
Expected: PASS (5 tests)

- [ ] **Step 8.9: Implementa `components/Projects/Projects.tsx`**

```tsx
'use client'
import { useState } from 'react'
import type { GHRepo } from '@/lib/types'
import { ProjectCard } from './ProjectCard'
import { FilterBar } from './FilterBar'
import { ScrollReveal } from '@/components/shared/ScrollReveal'

interface ProjectsProps {
  repos: GHRepo[]
}

export function Projects({ repos }: ProjectsProps) {
  const [filter, setFilter] = useState('All')

  const languages = [...new Set(
    repos.map(r => r.language).filter((l): l is string => l !== null)
  )]

  const filtered = filter === 'All'
    ? repos
    : repos.filter(r => r.language === filter)

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <h2 className="section-title">./projects</h2>
          <FilterBar languages={languages} selected={filter} onChange={setFilter} />
        </ScrollReveal>
        <div className="projects-grid">
          {filtered.map((repo, i) => (
            <ScrollReveal key={repo.id} delay={i * 60}>
              <ProjectCard repo={repo} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 8.10: Esegui tutti i test — devono passare**

```bash
npm test
```
Expected: PASS (tutti i test)

- [ ] **Step 8.11: Commit**

```bash
git add components/Projects/ __tests__/components/ProjectCard.test.tsx __tests__/components/FilterBar.test.tsx
git commit -m "feat: Projects section con card dinamiche, filtri per linguaggio e test"
```

---

## Task 9: Skills (TDD) + Contact

**Files:**
- Create: `components/Skills/Skills.tsx`
- Create: `components/Contact/Contact.tsx`
- Create: `__tests__/components/Skills.test.tsx`

- [ ] **Step 9.1: Scrivi test Skills (RED)**

Crea `__tests__/components/Skills.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { Skills } from '@/components/Skills/Skills'

describe('Skills', () => {
  it('mostra il titolo sezione', () => {
    render(<Skills />)
    expect(screen.getByText('./skills')).toBeInTheDocument()
  })

  it('mostra la categoria Languages', () => {
    render(<Skills />)
    expect(screen.getByText('Languages')).toBeInTheDocument()
  })

  it('mostra JavaScript tra le skill', () => {
    render(<Skills />)
    expect(screen.getByText('JavaScript')).toBeInTheDocument()
  })

  it('mostra Java tra le skill', () => {
    render(<Skills />)
    expect(screen.getByText('Java')).toBeInTheDocument()
  })

  it('mostra Docker tra le skill', () => {
    render(<Skills />)
    expect(screen.getByText('Docker')).toBeInTheDocument()
  })
})
```

- [ ] **Step 9.2: Esegui il test — deve fallire**

```bash
npm test -- --testPathPattern=Skills
```
Expected: FAIL

- [ ] **Step 9.3: Implementa `components/Skills/Skills.tsx`**

```tsx
import { ScrollReveal } from '@/components/shared/ScrollReveal'

const SKILLS: Record<string, string[]> = {
  Languages: ['JavaScript', 'Java', 'Python', 'PHP', 'HTML'],
  Backend:   ['Node.js', 'TCP/IP', 'MQTT', 'REST API'],
  Tools:     ['Docker', 'Git', 'GitHub'],
  Other:     ['Blockchain', 'IoT', 'Cybersecurity'],
}

export function Skills() {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="section-title">./skills</h2>
        </ScrollReveal>
        {Object.entries(SKILLS).map(([category, items], i) => (
          <ScrollReveal key={category} delay={i * 80}>
            <div className="skills-category">
              <h3 className="skills-category-title">{category}</h3>
              <div className="skills-badges">
                {items.map(skill => (
                  <span key={skill} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 9.4: Esegui il test — deve passare**

```bash
npm test -- --testPathPattern=Skills
```
Expected: PASS (5 tests)

- [ ] **Step 9.5: Implementa `components/Contact/Contact.tsx`**

```tsx
import { ScrollReveal } from '@/components/shared/ScrollReveal'

export function Contact() {
  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <ScrollReveal>
          <h2 className="section-title" style={{ justifyContent: 'center', display: 'flex' }}>
            ./contact
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '13px' }}>
            $ echo &quot;get in touch&quot;
          </p>
          <div className="contact-links">
            <a
              href="https://github.com/Bertii1"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              github.com/Bertii1
            </a>
            <a href="mailto:filippoberti104@gmail.com" className="contact-link">
              filippoberti104@gmail.com
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
```

- [ ] **Step 9.6: Esegui tutti i test**

```bash
npm test
```
Expected: PASS (tutti)

- [ ] **Step 9.7: Commit**

```bash
git add components/Skills/ components/Contact/ __tests__/components/Skills.test.tsx
git commit -m "feat: Skills e Contact section con test"
```

---

## Task 10: Layout principale + pagina Home

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 10.1: Aggiorna `app/layout.tsx`**

```tsx
import type { Metadata } from 'next'
import './globals.css'
import dynamic from 'next/dynamic'

const Particles = dynamic(
  () => import('@/components/shared/Particles').then(m => m.Particles),
  { ssr: false }
)

export const metadata: Metadata = {
  title: 'Filippo Berti — Developer',
  description: 'Portfolio personale di Filippo Berti, developer. Progetti in JavaScript, Java, Python, PHP.',
  openGraph: {
    title: 'Filippo Berti — Developer',
    description: 'Portfolio personale di Filippo Berti, developer.',
    url: 'https://bertii1.vercel.app',
    siteName: 'Filippo Berti',
    locale: 'it_IT',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <Particles />
        <nav className="nav">
          <a href="#home" className="nav-logo">~/</a>
          <div className="nav-links">
            <a href="#about">about</a>
            <a href="#projects">progetti</a>
            <a href="#skills">skills</a>
            <a href="#contact">contatti</a>
          </div>
        </nav>
        <div style={{ position: 'relative', zIndex: 2 }}>
          {children}
        </div>
      </body>
    </html>
  )
}
```

- [ ] **Step 10.2: Aggiorna `app/page.tsx`**

```tsx
import { getUser, getRepos } from '@/lib/github'
import { Hero } from '@/components/Hero/Hero'
import { About } from '@/components/About/About'
import { Projects } from '@/components/Projects/Projects'
import { Skills } from '@/components/Skills/Skills'
import { Contact } from '@/components/Contact/Contact'

export const revalidate = 3600

export default async function Home() {
  const [user, repos] = await Promise.all([getUser(), getRepos()])

  return (
    <main>
      <Hero />
      <About user={user} repos={repos} />
      <Projects repos={repos} />
      <Skills />
      <Contact />
    </main>
  )
}
```

- [ ] **Step 10.3: Esegui il dev server e verifica visivamente**

```bash
npm run dev
```

Apri `http://localhost:3000` e verifica:
- Nav visibile in alto
- Hero con finestra terminale e Matrix rain
- Sezione About con stats GitHub reali (22 repos, 12 followers)
- Sezione Projects con card filtrabili
- Sezione Skills con badge
- Sezione Contact con link

- [ ] **Step 10.4: Build di produzione (verifica errori TypeScript)**

```bash
npm run build
```
Expected: compilazione senza errori

- [ ] **Step 10.5: Esegui tutti i test**

```bash
npm test -- --coverage
```
Expected: PASS, coverage > 80% sulle funzioni testate

- [ ] **Step 10.6: Commit**

```bash
git add app/layout.tsx app/page.tsx
git commit -m "feat: layout principale con nav, particelle e composizione sezioni"
```

---

## Task 11: Deploy su Vercel

**Files:** nessun file aggiunto — configurazione via dashboard Vercel

- [ ] **Step 11.1: Crea repository GitHub**

```bash
gh repo create bertii1-portfolio --public --source=. --remote=origin --push
```

- [ ] **Step 11.2: Vai su vercel.com**

1. Login con account GitHub
2. "Add New Project"
3. Seleziona il repo `bertii1-portfolio`
4. Framework Preset: **Next.js** (rilevato automaticamente)
5. Lascia tutte le impostazioni di default
6. Clicca "Deploy"

- [ ] **Step 11.3: Verifica deploy**

Dopo ~2 minuti Vercel fornisce un URL tipo `bertii1-portfolio.vercel.app`.

Verifica nel browser:
- Il sito è online
- I dati GitHub sono reali e aggiornati
- Gli effetti visivi funzionano

- [ ] **Step 11.4: Verifica ISR (aggiornamento automatico)**

La pagina si rigenera automaticamente ogni ora. Non serve alcuna configurazione aggiuntiva — Vercel gestisce ISR nativamente con Next.js.

Per forzare una rigenerazione manuale: `vercel --prod` oppure un nuovo push al repo.

---

## Checklist finale

- [ ] `npm test` → tutti i test passano
- [ ] `npm run build` → build senza errori TypeScript
- [ ] Pagina carica dati reali da GitHub API
- [ ] MatrixRain visibile nell'hero
- [ ] Typewriter anima i comandi
- [ ] Glitch effect sul nome in About
- [ ] Particelle reagiscono al mouse
- [ ] Filtri progetti funzionano per linguaggio
- [ ] Scroll reveal su tutte le sezioni
- [ ] CRT scanlines visibili (sottili)
- [ ] Deploy su Vercel completato
