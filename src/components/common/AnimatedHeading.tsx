import { useEffect, useState } from 'react'

const scrambleCharacters = '!<>-_\\/[]{}-+*^?#'

function scrambleText(text: string, resolvedCharacters: number) {
  return [...text].map((character, index) => {
    if (character === ' ' || index < resolvedCharacters) return character
    return scrambleCharacters[Math.floor(Math.random() * scrambleCharacters.length)]
  }).join('')
}

type AnimatedHeadingProps = {
  as?: 'h1' | 'h2' | 'h3'
  className: string
  text: string
}

export function AnimatedHeading({ as: Heading = 'h2', className, text }: AnimatedHeadingProps) {
  const [displayText, setDisplayText] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? text
      : text.replace(/\S/g, '#')
  ))

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let resolvedCharacters = 0
    const intervalId = window.setInterval(() => {
      resolvedCharacters += 1
      if (resolvedCharacters >= text.length) {
        setDisplayText(text)
        window.clearInterval(intervalId)
        return
      }
      setDisplayText(scrambleText(text, resolvedCharacters))
    }, 70)

    return () => window.clearInterval(intervalId)
  }, [text])

  return (
    <Heading aria-label={text} className={`animar-titulo ${className}`}>
      <span aria-hidden="true">{displayText}</span>
    </Heading>
  )
}
