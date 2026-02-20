import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const defaultVariants = {
  hidden: { opacity: 0, y: 56 },
  visible: { opacity: 1, y: 0 },
}

const defaultTransition = {
  duration: 0.6,
  ease: [0.33, 1, 0.68, 1],
}

export function ScrollReveal({ children, className, delay = 0, once = true, amount = 0.2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, amount })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={defaultVariants}
      transition={{ ...defaultTransition, delay }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerGroup({ children, className, staggerChildren = 0.08, delayChildren = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        visible: {
          transition: {
            staggerChildren,
            delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 56 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } },
      }}
    >
      {children}
    </motion.div>
  )
}
