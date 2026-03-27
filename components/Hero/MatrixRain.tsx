'use client'
import { useEffect, useRef } from 'react'

const CHARS = 'アイウエオカキクケコサシスセソ0123456789ABCDEF'

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    const cols = Math.floor(canvas.width / 14)
    const drops = Array<number>(cols).fill(1)
    let intervalId: ReturnType<typeof setInterval>

    const draw = () => {
      ctx.fillStyle = 'rgba(10, 10, 15, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#00ff88'
      ctx.font = '14px monospace'

      drops.forEach((y, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)]
        ctx.fillText(char, i * 14, y * 14)
        if (y * 14 > canvas.height && Math.random() > 0.975) drops[i] = 0
        drops[i]++
      })
    }

    intervalId = setInterval(draw, 50)
    window.addEventListener('resize', resize)

    return () => {
      clearInterval(intervalId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0"
      style={{ opacity: 0.25 }}
      aria-hidden="true"
    />
  )
}
