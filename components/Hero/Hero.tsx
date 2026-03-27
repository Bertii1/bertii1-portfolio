'use client'
import dynamic from 'next/dynamic'
import { Typewriter } from './Typewriter'

const MatrixRain = dynamic(
  () => import('./MatrixRain').then(m => m.MatrixRain),
  { ssr: false }
)

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <MatrixRain />
      <div className="relative w-full max-w-2xl mx-auto px-4" style={{ zIndex: 2 }}>
        <div className="terminal-window">
          <div className="terminal-header">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
            <span className="terminal-title">~/portfolio — bertii1</span>
          </div>
          <div className="terminal-body">
            <Typewriter />
          </div>
        </div>
        <div className="mt-8 flex gap-4">
          <a href="#projects" className="btn-primary">./projects</a>
          <a href="#about" className="btn-secondary">./about</a>
        </div>
      </div>
    </section>
  )
}
