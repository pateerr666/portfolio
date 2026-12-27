import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'

import { site } from '../../data/site'
import { EASE_IN_OUT, EASE_OUT, INTRO_DELAY, shouldShowIntro } from '../lib/motion'

// A short counted reveal on first visit per tab. Everything is skipped when
// the user prefers reduced motion.
export function Preloader() {
  const [show, setShow] = useState(shouldShowIntro)
  // Keep the counter in a motion value so climbing to 100 never re-renders React.
  const count = useMotionValue(0)
  const rounded = useTransform(count, (value) => Math.round(value))

  useEffect(() => {
    if (!show) return
    document.body.style.overflow = 'hidden'
    count.set(0)
    const controls = animate(count, 100, { duration: 1.15, ease: EASE_IN_OUT })
    const timer = window.setTimeout(() => {
      setShow(false)
      sessionStorage.setItem('preloaded', '1')
    }, INTRO_DELAY * 1000 + 150)
    return () => {
      controls.stop()
      window.clearTimeout(timer)
      document.body.style.overflow = ''
    }
  }, [show, count])

  const brand = `${site.nick}*`

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex items-end justify-between overflow-hidden bg-blue p-6 text-lime sm:p-10"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: EASE_IN_OUT }}
        >
          {/* Loading line fills from the left edge while the count climbs. */}
          <motion.span
            aria-hidden
            className="absolute left-0 top-0 h-[3px] w-full origin-left bg-lime"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: EASE_IN_OUT }}
          />
          <motion.div
            className="flex w-full items-end justify-between"
            exit={{ y: -56, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_IN_OUT }}
          >
            <span className="flex overflow-hidden pb-[0.1em] -mb-[0.1em] font-display text-[32px] sm:text-[48px]" aria-hidden>
              {brand.split('').map((char, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: '115%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.06 + i * 0.04, ease: EASE_OUT }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="sr-only">{brand}</span>
            <motion.p
              className="font-display tabular-nums text-[80px] leading-none sm:text-[140px]"
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
            >
              {rounded}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
