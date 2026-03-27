import { render, screen } from '@testing-library/react'
import { About } from '@/components/About/About'
import type { GHUser, GHRepo } from '@/lib/types'

// Mock ScrollReveal to avoid IntersectionObserver in tests
jest.mock('@/components/shared/ScrollReveal', () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))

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
