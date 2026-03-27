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
