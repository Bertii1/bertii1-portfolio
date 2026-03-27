import type { Metadata } from 'next'
import './globals.css'
import { ParticlesClient } from '@/components/shared/ParticlesClient'

export const metadata: Metadata = {
  title: 'Filippo Berti — Developer',
  description: 'Portfolio personale di Filippo Berti, developer. Progetti in JavaScript, Java, Python, PHP.',
  openGraph: {
    title: 'Filippo Berti — Developer',
    description: 'Portfolio personale di Filippo Berti, developer.',
    url: 'https://bertii1.vercel.app',
    siteName: 'Filippo Berti',
    locale: 'it_IT',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <ParticlesClient />
        <nav className="nav">
          <a href="#home" className="nav-logo">~/</a>
          <div className="nav-links">
            <a href="#about">about</a>
            <a href="#projects">progetti</a>
            <a href="#skills">skills</a>
            <a href="#contact">contatti</a>
          </div>
        </nav>
        <div style={{ position: 'relative', zIndex: 2 }}>
          {children}
        </div>
      </body>
    </html>
  )
}
