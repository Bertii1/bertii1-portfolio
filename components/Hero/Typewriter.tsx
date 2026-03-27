'use client'
import { useTypewriter, TerminalLine } from './useTypewriter'

const LINES: TerminalLine[] = [
  { text: '$ whoami',                                              type: 'command' },
  { text: '> filippo_berti — developer',                          type: 'output'  },
  { text: '$ ls projects/',                                       type: 'command' },
  { text: '> classeviva/ blockchain/ balistica/ cybersec/ mqtt/', type: 'output'  },
  { text: '$ cat skills.txt',                                     type: 'command' },
  { text: '> JS · Java · Python · PHP · Docker · MQTT',           type: 'output'  },
]

export function Typewriter() {
  const { displayed, currentText, currentLineType, done } = useTypewriter(LINES)

  return (
    <div className="typewriter" aria-label="terminal output">
      {displayed.map((line, i) => (
        <div key={i} className={`terminal-line ${line.type}`}>
          {line.text}
        </div>
      ))}
      {!done && (
        <div className={`terminal-line ${currentLineType ?? 'command'}`}>
          {currentText}
          <span className="cursor" aria-hidden="true">█</span>
        </div>
      )}
      {done && <span className="cursor" aria-hidden="true">█</span>}
    </div>
  )
}
