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
