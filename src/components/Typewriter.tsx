import { useEffect, useState } from 'react'

interface Props {
  words: readonly string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
}

export default function Typewriter({
  words,
  typingSpeed = 90,
  deletingSpeed = 45,
  pauseDuration = 1400,
}: Props) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState<'typing' | 'deleting'>('typing')

  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (reducedMotion) return
    const currentWord = words[wordIndex % words.length] ?? ''
    let timeout: ReturnType<typeof setTimeout>

    if (phase === 'typing') {
      if (text.length < currentWord.length) {
        timeout = setTimeout(
          () => setText(currentWord.slice(0, text.length + 1)),
          typingSpeed,
        )
      } else {
        timeout = setTimeout(() => setPhase('deleting'), pauseDuration)
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(
          () => setText(currentWord.slice(0, text.length - 1)),
          deletingSpeed,
        )
      } else {
        timeout = setTimeout(() => {
          setWordIndex((i) => (i + 1) % words.length)
          setPhase('typing')
        }, 400)
      }
    }

    return () => clearTimeout(timeout)
  }, [text, phase, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration, reducedMotion])

  if (reducedMotion) return <span>{words[0]}</span>

  return (
    <span className="whitespace-nowrap">
      {text}
      <span className="ml-1 inline-block animate-[blink-cursor_1s_step-end_infinite]">▍</span>
    </span>
  )
}
