'use client'

import { useEffect, useRef } from 'react'
import { setupLedBoard } from './led-board'
import {
  setupElevator,
  setupEventPicker,
  setupGefForm,
  setupHero,
  setupPeopleSearch,
} from './g2-effects'

const FEATURES = {
  hero: setupHero,
  elevator: setupElevator,
  ledBoard: setupLedBoard,
  gefForm: setupGefForm,
  eventPicker: setupEventPicker,
  peopleSearch: setupPeopleSearch,
}

export type G2Feature = keyof typeof FEATURES

/** Attaches the page's scripted behaviors to the server-rendered G2 markup. */
export default function G2Behavior({ features }: { features: G2Feature[] }) {
  const marker = useRef<HTMLSpanElement>(null)
  const key = features.join(',')
  useEffect(() => {
    const root = marker.current?.closest<HTMLElement>('.g2')
    if (!root) return
    const cleanups = key
      .split(',')
      .filter(Boolean)
      .map((f) => FEATURES[f as G2Feature](root))
    return () => cleanups.forEach((c) => c())
  }, [key])
  return <span ref={marker} hidden />
}
