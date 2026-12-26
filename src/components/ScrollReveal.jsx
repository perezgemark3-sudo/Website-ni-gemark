import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollReveal({ children, className = '', delay = 0, onClick }) {
  const ref = useRef(null)
  useEffect(() => {
    const tween = gsap.fromTo(ref.current,
      { y: 38, opacity: 0, filter: 'blur(8px)' },
      {
        y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9, delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true },
      },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [delay])
  return <div ref={ref} className={className} onClick={onClick}>{children}</div>
}
