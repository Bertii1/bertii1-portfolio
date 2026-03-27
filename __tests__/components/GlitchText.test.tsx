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
