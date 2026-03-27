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
