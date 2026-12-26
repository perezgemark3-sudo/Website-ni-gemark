import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function SplitText({ children, className = '', stagger = 0.025, as: Tag = 'span' }) {
  const ref = useRef(null)

  useEffect(() => {
    const chars = ref.current?.querySelectorAll('[data-char]')
    if (!chars?.length) return
    const tween = gsap.fromTo(chars,
      { y: 28, opacity: 0, rotateX: -35 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.75, stagger, ease: 'power3.out', delay: 0.15 },
    )
    return () => tween.kill()
  }, [children, stagger])

  const words = String(children).split(' ')
  return (
    <Tag ref={ref} className={className} aria-label={children}>
      {words.map((word, wordIndex) => (
        <span className="split-word" key={`${word}-${wordIndex}`} aria-hidden="true">
          {[...word].map((char, charIndex) => (
            <span className="split-char" data-char key={charIndex}>{char}</span>
          ))}
          {wordIndex < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  )
}
