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
