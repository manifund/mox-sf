import { describe, it, expect } from 'vitest'
import { EVENT_FLOOR_OPTIONS, getEventFloor } from './event-floors'

describe('event floors', () => {
  it('offers floors 1 through 4, each with a default room record', () => {
    expect(EVENT_FLOOR_OPTIONS.map((f) => f.number)).toEqual(['1', '2', '3', '4'])
    for (const f of EVENT_FLOOR_OPTIONS) expect(f.roomId).toMatch(/^rec[A-Za-z0-9]{14}$/)
  })

  it('looks up floors by number', () => {
    expect(getEventFloor('4')?.roomName).toBe('4F Auditorium')
    expect(getEventFloor('5')).toBeUndefined()
    expect(getEventFloor('')).toBeUndefined()
    expect(getEventFloor(3)).toBeUndefined()
  })
})
