import { ScrollReveal } from '@/components/shared/ScrollReveal'

export function Contact() {
  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <ScrollReveal>
          <h2 className="section-title" style={{ display: 'flex', justifyContent: 'center' }}>
            ./contact
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '13px' }}>
            $ echo &quot;get in touch&quot;
          </p>
          <div className="contact-links">
            <a
              href="https://github.com/Bertii1"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              github.com/Bertii1
            </a>
            <a href="mailto:filippoberti104@gmail.com" className="contact-link">
              filippoberti104@gmail.com
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
