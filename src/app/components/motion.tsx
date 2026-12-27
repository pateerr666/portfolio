// Small motion primitives used across the site.
// With reduced motion on, each one renders a static element: no observers,
// no pointer handlers and no springs left running.

import { motion, useMotionValue, useSpring } from 'motion/react'
import { useRef, type PointerEvent, type ReactNode } from 'react'

import { EASE_OUT, SPRING_SOFT, SPRING_SNAPPY, useReducedMotion } from '../lib/motion'

type RevealProps = { children: ReactNode; delay?: number; y?: number; className?: string }

// Fades and lifts content into view once.
export function Reveal({ children, delay = 0, y = 40, className }: RevealProps) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.95, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  )
}

// One line of display type rising from behind a mask.
export function MaskLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
      {reduce ? (
        <span className="block">{children}</span>
      ) : (
        <motion.span
          className="block"
          initial={{ y: '120%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 1.05, delay, ease: EASE_OUT }}
        >
          {children}
        </motion.span>
      )}
    </span>
  )
}

type TiltProps = { children: ReactNode; className?: string }

const TILT_MAX = 6
const HOVER_SCALE = 1.012
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

function hasFinePointer(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(FINE_POINTER_QUERY).matches
}

// Subtle 3D tilt toward the pointer, springing back on leave.
// Phones get a static card: no pointer listeners or idle springs.
export function TiltCard({ children, className }: TiltProps) {
  const reduce = useReducedMotion()
  if (reduce || !hasFinePointer()) return <div className={className ?? 'inline-flex'}>{children}</div>
  return (
    <TiltLayer className={className}>
      {children}
    </TiltLayer>
  )
}

function TiltLayer({ children, className }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const sx = useSpring(rotateX, SPRING_SOFT)
  const sy = useSpring(rotateY, SPRING_SOFT)

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)))
    const py = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)))
    rotateY.set(px * TILT_MAX)
    rotateX.set(-py * TILT_MAX)
  }

  function handleLeave() {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className ?? 'inline-flex'}
      style={{ rotateX: sx, rotateY: sy, transformPerspective: 1100 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileHover={{ scale: HOVER_SCALE }}
      transition={SPRING_SOFT}
    >
      {children}
    </motion.div>
  )
}

// Pulls a button toward the pointer, then springs back. Press feedback stays on touch.
export function Magnetic({ children, strength = 0.22 }: { children: ReactNode; strength?: number }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className="inline-flex">{children}</div>
  return <MagneticLayer strength={strength}>{children}</MagneticLayer>
}

function MagneticLayer({ children, strength = 0.22 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, SPRING_SNAPPY)
  const sy = useSpring(y, SPRING_SNAPPY)

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  function handleLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className="inline-flex"
      style={{ x: sx, y: sy }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
      transition={SPRING_SNAPPY}
    >
      {children}
    </motion.div>
  )
}
