import { useRef, useState, useEffect } from 'react'
import { useInView } from 'framer-motion'
import { StaggerItem } from './ScrollReveal'

export default function StatCard({ value, suffix, title, description }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const target = typeof value === 'number' ? value : parseInt(value, 10)
    const duration = target > 100 ? 400 : 1500
    const startTime = performance.now()
    let raf
    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - (1 - progress) ** 2
      setCount(Math.round(easeOut * target))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <StaggerItem>
      <div className="stat-card" ref={ref}>
        <span className="stat-big">{count}</span>
        {suffix && <span className="stat-suffix">{suffix}</span>}
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
    </StaggerItem>
  )
}
