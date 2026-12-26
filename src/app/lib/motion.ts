// Shared movement curves, reduced-motion preference and intro timing.

import { useSyncExternalStore } from 'react'

export const EASE_OUT = [0.16, 1, 0.3, 1] as const
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const
export const SPRING_SOFT = { type: 'spring', stiffness: 180, damping: 26, mass: 0.9 } as const
export const SPRING_SNAPPY = { type: 'spring', stiffness: 320, damping: 30, mass: 0.65 } as const

// Seconds the first-visit intro waits before the hero starts moving.
export const INTRO_DELAY = 1.3

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(REDUCED_MOTION_QUERY).matches
}

function subscribeReducedMotion(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCED_MOTION_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

// Follows live OS/browser changes. Motion's own hook only reads the value at mount.
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false)
}

// True only on a first visit in this tab, and never when reduced motion is on.
export function shouldShowIntro(): boolean {
  if (typeof window === 'undefined' || prefersReducedMotion()) return false
  return !sessionStorage.getItem('preloaded')
}
