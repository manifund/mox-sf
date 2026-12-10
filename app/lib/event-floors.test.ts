import { describe, it, expect } from 'vitest'
import {
  EVENT_FLOOR_OPTIONS,
  isEventFloor,
  isUnknownFieldError,
  notesWithRequestedFloor,
} from './event-floors'

describe('event floors', () => {
  it('offers floors 1 through 4', () => {
    expect(EVENT_FLOOR_OPTIONS.map((f) => f.number)).toEqual(['1', '2', '3', '4'])
  })

  it('validates floor numbers', () => {
    expect(isEventFloor('3')).toBe(true)
    expect(isEventFloor('5')).toBe(false)
    expect(isEventFloor('')).toBe(false)
    expect(isEventFloor(3)).toBe(false)
  })

  it('prepends the requested floor to notes', () => {
    expect(notesWithRequestedFloor(undefined, '2')).toBe('Requested floor: Floor 2')
    expect(notesWithRequestedFloor('  bring a projector ', '4')).toBe(
      'Requested floor: Floor 4\n\nbring a projector'
    )
  })

  it('detects Airtable unknown-field errors', () => {
    const err = new Error(
      'Airtable create error: 422 Unprocessable Entity - {"error":{"type":"UNKNOWN_FIELD_NAME","message":"Unknown field name: \\"Requested Floor\\""}}'
    )
    expect(isUnknownFieldError(err)).toBe(true)
    expect(isUnknownFieldError(new Error('500'))).toBe(false)
    expect(isUnknownFieldError('UNKNOWN_FIELD_NAME')).toBe(false)
  })
})
