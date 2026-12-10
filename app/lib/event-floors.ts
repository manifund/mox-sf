// Floor choices offered to organizers on /portal/submit-event.
//
// How floors work for events: staff link each event to one or more Rooms
// ("Assigned Rooms"), and each Room links to a Floor. The organizer's pick is
// only a request, stored in the Events "Requested Floor" field (a link to the
// Floors table). Staff still assign the actual rooms.

export interface EventFloorOption {
  number: string // "1"–"4"
  label: string
  hint: string
}

export const EVENT_FLOOR_OPTIONS: EventFloorOption[] = [
  { number: '1', label: 'Floor 1 (the Plaza)', hint: 'ground floor main space' },
  { number: '2', label: 'Floor 2', hint: 'open area' },
  { number: '3', label: 'Floor 3', hint: 'auditorium + cafeteria' },
  { number: '4', label: 'Floor 4', hint: 'auditorium + kitchenette, our biggest space' },
]

export function isEventFloor(value: unknown): value is string {
  return typeof value === 'string' && EVENT_FLOOR_OPTIONS.some((f) => f.number === value)
}

export function eventFloorName(number: string): string {
  return `Floor ${number}`
}

/** Prepends the requested floor to staff notes, for when the linked field can't be written. */
export function notesWithRequestedFloor(notes: string | undefined, floor: string): string {
  const line = `Requested floor: ${eventFloorName(floor)}`
  return notes?.trim() ? `${line}\n\n${notes.trim()}` : line
}

/** True when an Airtable error says a field name doesn't exist in the table. */
export function isUnknownFieldError(error: unknown): boolean {
  return error instanceof Error && error.message.includes('UNKNOWN_FIELD_NAME')
}
