import { ScrollReveal } from '@/components/shared/ScrollReveal'

const SKILLS: Record<string, string[]> = {
  Languages: ['JavaScript', 'Java', 'Python', 'PHP', 'HTML'],
  Backend:   ['Node.js', 'TCP/IP', 'MQTT', 'REST API'],
  Tools:     ['Docker', 'Git', 'GitHub'],
  Other:     ['Blockchain', 'IoT', 'Cybersecurity'],
}

export function Skills() {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="section-title">./skills</h2>
        </ScrollReveal>
        {Object.entries(SKILLS).map(([category, items], i) => (
          <ScrollReveal key={category} delay={i * 80}>
            <div className="skills-category">
              <h3 className="skills-category-title">{category}</h3>
              <div className="skills-badges">
                {items.map(skill => (
                  <span key={skill} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
