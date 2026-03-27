'use client'
import dynamic from 'next/dynamic'

const Particles = dynamic(
  () => import('@/components/shared/Particles').then(m => m.Particles),
  { ssr: false }
)

export function ParticlesClient() {
  return <Particles />
}
