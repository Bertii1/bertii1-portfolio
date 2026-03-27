import { render, screen } from '@testing-library/react'
import { ScrollReveal } from '@/components/shared/ScrollReveal'

const mockObserve = jest.fn()
const mockDisconnect = jest.fn()

beforeEach(() => {
  global.IntersectionObserver = jest.fn().mockImplementation(() => ({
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
