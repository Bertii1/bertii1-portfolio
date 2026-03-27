interface GlitchTextProps {
  text: string
  className?: string
}

export function GlitchText({ text, className }: GlitchTextProps) {
  return (
    <span
      className={`glitch${className ? ` ${className}` : ''}`}
      data-text={text}
    >
      {text}
    </span>
  )
}
