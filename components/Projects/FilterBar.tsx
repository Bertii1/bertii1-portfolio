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
