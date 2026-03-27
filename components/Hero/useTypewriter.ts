import { useState, useEffect } from 'react'

export interface TerminalLine {
  text: string
  type: 'command' | 'output'
}

interface TypewriterState {
  displayed: TerminalLine[]
  currentText: string
  currentLineType: 'command' | 'output' | undefined
  done: boolean
}

export function useTypewriter(lines: TerminalLine[], speed = 55): TypewriterState {
  const [displayed, setDisplayed] = useState<TerminalLine[]>([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (currentLine >= lines.length) {
      setDone(true)
      return
    }
    const line = lines[currentLine]
    if (currentChar < line.text.length) {
      const delay = line.type === 'command' ? speed : speed / 2
      const t = setTimeout(() => setCurrentChar(c => c + 1), delay)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setDisplayed(d => [...d, line])
        setCurrentLine(l => l + 1)
        setCurrentChar(0)
      }, 350)
      return () => clearTimeout(t)
    }
  }, [currentLine, currentChar, lines, speed])

  return {
    displayed,
    currentText: currentLine < lines.length ? lines[currentLine].text.slice(0, currentChar) : '',
    currentLineType: lines[currentLine]?.type,
    done,
  }
}
