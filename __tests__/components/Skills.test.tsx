import { render, screen } from '@testing-library/react'
import { Skills } from '@/components/Skills/Skills'

// Mock ScrollReveal
jest.mock('@/components/shared/ScrollReveal', () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))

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
