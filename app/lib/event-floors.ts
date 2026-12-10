// Floor choices offered to organizers on /portal/submit-event.
//
// How floors work for events: each event links to one or more Rooms via
// "Assigned Rooms", and each Room links to a Floor (see "Floor Rollup (from
// Assigned Rooms)"). Picking a floor here assigns that floor's default event
// room; staff can still change Assigned Rooms in Airtable afterwards.

export interface EventFloorOption {
  number: string // "1"–"4"
  label: string
  roomName: string // display name of the default room, as in the Rooms table
  roomId: string // Rooms table record id
}

export const EVENT_FLOOR_OPTIONS: EventFloorOption[] = [
  { number: '1', label: 'Floor 1 main space', roomName: '1F Main Space (Luna)', roomId: 'recPKZ3HjAjVfakd8' },
  { number: '2', label: 'Floor 2 open area', roomName: '2F Open Area - Nutria', roomId: 'rec7CsM1ToNNeYxb2' },
  { number: '3', label: 'Floor 3 open area', roomName: 'Tales of Desksea', roomId: 'recfmpD5Yb23jpY0h' },
  { number: '4', label: 'Floor 4 auditorium (largest)', roomName: '4F Auditorium', roomId: 'recSBKHKG432qI2Gd' },
]

export function getEventFloor(number: unknown): EventFloorOption | undefined {
  return EVENT_FLOOR_OPTIONS.find((f) => f.number === number)
}
