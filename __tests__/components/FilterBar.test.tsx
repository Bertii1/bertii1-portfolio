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
