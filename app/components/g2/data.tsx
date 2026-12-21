/* Live content for the G2 pages, all read from Airtable: upcoming events,
   staff, member cards, the offices board, Plaza photos and the people
   directory. Each section renders nothing if its data can't be loaded, so a
   failed fetch never breaks the page. */

import { Fragment } from 'react'
import { getEvents, type Event } from '@/app/lib/events'
import { findRecords, getRecords, Tables } from '@/app/lib/airtable'
import {
  buildDirectoryData,
  formatUrl,
  getOrgs,
  getPeople,
  getPrograms,
  getStaff,
  HIDDEN_PROGRAMS,
  type Org,
  type Person,
  type Program,
  type Staff,
} from '@/app/people/people'

const CACHE_SECONDS = 300
const EVENT_ROWS = 5
const MEMBER_CARDS = 20

async function settle<T>(label: string, p: Promise<T>): Promise<T | null> {
  try {
    return await p
  } catch (e) {
    console.error(`G2 page: ${label} failed:`, e)
    return null
  }
}

// ---------- events ----------

function pacific(d: Date) {
  const tz = 'America/Los_Angeles'
  const day = d.toLocaleDateString('en-US', { weekday: 'short', timeZone: tz }).toUpperCase()
  const time = d
    .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz })
    .replace(':00', '')
    .replace(/\s?(AM|PM)/, (_, ap: string) => ap.toLowerCase())
  return { day, time }
}

function upcoming(events: Event[]) {
  const now = Date.now()
  return events
    .filter((e) => (e.endDate ?? new Date(e.startDate.getTime() + 2 * 3600e3)).getTime() >= now)
    .sort((a, b) => a.startDate.getTime() - b.startDate.getTime())
    .slice(0, EVENT_ROWS)
}

/** Rows for the homepage LED events board; each row links to its event page. */
export async function EventRows() {
  const events = await settle('events', getEvents())
  const next = events ? upcoming(events) : []
  return (
    <>
      {next.map((e) => {
        const { day, time } = pacific(e.startDate)
        const url = e.url || '/events'
        const external = /^https?:\/\//.test(url) && !url.startsWith('https://moxsf.com')
        return (
          <a
            key={e.id}
            className="row"
            role="row"
            href={url}
            {...(external ? { target: '_blank', rel: 'noopener' } : {})}
            aria-label={`${day} ${time} ${e.name}`}
          >
            <span aria-hidden="true">{day}</span>
            <span aria-hidden="true">{time}</span>
            <span className="nm" aria-hidden="true">
              <span>{e.name}</span>
            </span>
          </a>
        )
      })}
    </>
  )
}

// ---------- people ----------

const photoUrl = (p: Person) => {
  const ph = p.photo?.[0]
  return ph?.thumbnails?.large?.url || ph?.url || ''
}

function Into({ work, fun }: { work: React.ReactNode; fun: React.ReactNode }) {
  if (work && fun)
    return (
      <>
        {' is into '}
        <i>{work}</i>
        {' and '}
        <i>{fun}</i>
      </>
    )
  if (work || fun)
    return (
      <>
        {' is into '}
        <i>{work || fun}</i>
      </>
    )
  return <> </>
}

type StaffCard = {
  id: string
  name: string
  title: string
  email: string
  contactFor: string[]
  rank: number
  photo: string
  work: string | null
  fun: string | null
}

/** Every row of the Airtable Staff table with a title or email, whatever the
    linked person's member Status. Name, photo and interests come from the
    linked People record ("Main Record") when there is one. */
async function staffFromAirtable(): Promise<StaffCard[]> {
  const rows = await findRecords<{
    Title?: string
    'Main Record'?: string[]
    'Staff Email'?: string
    'Contact for'?: string[]
    Rank?: number
  }>(Tables.Staff, '', { revalidate: CACHE_SECONDS })
  const ids = [...new Set(rows.map((r) => r.fields['Main Record']?.[0]).filter(Boolean))] as string[]
  const people = ids.length
    ? await findRecords<{
        Name?: string
        Photo?: { url: string; thumbnails?: { large?: { url: string } } }[]
        'Work thing'?: string
        'Fun thing'?: string
      }>(Tables.People, `OR(${ids.map((id) => `RECORD_ID()="${id}"`).join(',')})`, {
        fields: ['Name', 'Photo', 'Work thing', 'Fun thing'],
        revalidate: CACHE_SECONDS,
      })
    : []
  const byId = new Map(people.map((r) => [r.id, r.fields]))
  return rows
    .filter((r) => r.fields.Title?.trim() || r.fields['Staff Email']?.trim())
    .map((r) => {
      const p = byId.get(r.fields['Main Record']?.[0] ?? '')
      const email = (r.fields['Staff Email'] || '').trim().toLowerCase()
      const fromEmail = email.split('@')[0].replace(/^./, (c) => c.toUpperCase())
      const ph = p?.Photo?.[0]
      return {
        id: r.id,
        name: p?.Name?.trim() || fromEmail || 'Mox staff',
        title: (r.fields.Title || '').trim(),
        email,
        contactFor: r.fields['Contact for'] || [],
        rank: r.fields.Rank ?? 999,
        photo: ph?.thumbnails?.large?.url || ph?.url || '',
        work: p?.['Work thing'] || null,
        fun: p?.['Fun thing'] || null,
      }
    })
    .sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name))
}

function StaffList({ staff }: { staff: StaffCard[] }) {
  return (
    <>
      {staff.map((s) => (
        <article className="sc ch" key={s.id}>
          {s.photo ? (
            <img src={s.photo} alt={s.name} />
          ) : (
            <span className="sc-ph" aria-hidden="true">
              {s.name.charAt(0)}
            </span>
          )}
          <div>
            <span className="role">{s.title.toUpperCase()}</span>
            <h4>
              <b>{s.name}</b>
              <Into work={s.work} fun={s.fun} />
            </h4>
            {s.contactFor.length > 0 && (
              <div className="tags">
                <span className="k">contact for:</span>
                {s.contactFor.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            )}
            {s.email && (
              <a className="mail" href={`mailto:${s.email}`}>
                {s.email}
              </a>
            )}
          </div>
        </article>
      ))}
    </>
  )
}

export async function StaffCards() {
  const staff = await settle('staff', staffFromAirtable())
  return staff?.length ? <StaffList staff={staff} /> : null
}

type Directory = { people: Person[]; orgs: Map<string, Org>; programs: Map<string, Program>; staff: Staff[] }

async function directoryData(): Promise<Directory | null> {
  const [people, orgs, programs] = await Promise.all([
    settle('people', getPeople()),
    settle('orgs', getOrgs()),
    settle('programs', getPrograms()),
  ])
  if (!people || !orgs || !programs) return null
  const staff = (await settle('staff', getStaff(people))) ?? []
  return { people, orgs, programs, staff }
}

export async function MemberCount() {
  const people = await settle('people', getPeople())
  return <>{people ? people.length : ''}</>
}

function shuffle<T>(a: T[]) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Twenty random members who have a photo and both "is into" lines. */
export async function MemberCards() {
  const d = await directoryData()
  if (!d) return null
  const staffIds = new Set(d.staff.map((s) => s.person?.id).filter(Boolean))
  const pool = d.people.filter(
    (p) => p.tier !== 'Staff' && !staffIds.has(p.id) && photoUrl(p) && p.workThing && p.funThing
  )
  return (
    <>
      {shuffle(pool)
        .slice(0, MEMBER_CARDS)
        .map((p) => {
          const prog = p.program?.[0] ? d.programs.get(p.program[0]) : undefined
          const org = p.org?.[0] ? d.orgs.get(p.org[0]) : undefined
          const label =
            prog && !HIDDEN_PROGRAMS.includes(prog.name)
              ? prog.name
              : org && !org.stealth && org.name
                ? org.name
                : 'Members'
          return (
            <div className="m" key={p.id}>
              <img src={photoUrl(p)} alt={p.name} />
              <p>
                <small>{label}</small>
                <b>{p.name}</b>
                <Into work={p.workThing} fun={p.funThing} />
              </p>
            </div>
          )
        })}
    </>
  )
}

// ---------- offices board ----------

type OfficeOrg = { name: string; rooms: string[] }

/** Orgs whose Status is "Joined" and that have a room. When a linked room's
    "Room #" is blank, the number at the start of the room's Name is used
    (e.g. "307" or "403 - Cardamom"). Stealth orgs are left off. */
async function joinedOffices(): Promise<OfficeOrg[]> {
  const records = await findRecords<{ Name?: string; Stealth?: boolean; 'Room #'?: string[]; Rooms?: string[] }>(
    Tables.Orgs,
    '{Status}="Joined"',
    { fields: ['Name', 'Stealth', 'Room #', 'Rooms'], revalidate: CACHE_SECONDS }
  )
  const orgs = records.filter((r) => r.fields.Name && !r.fields.Stealth)
  const roomIds = [...new Set(orgs.flatMap((r) => (r.fields['Room #']?.length ? [] : r.fields.Rooms || [])))]
  const roomNo = new Map<string, string>()
  if (roomIds.length) {
    const rooms = await findRecords<{ Name?: string; 'Room #'?: string }>(
      Tables.Rooms,
      `OR(${roomIds.map((id) => `RECORD_ID()="${id}"`).join(',')})`,
      { fields: ['Name', 'Room #'], revalidate: CACHE_SECONDS }
    )
    for (const r of rooms) {
      const n = String(r.fields['Room #'] || r.fields.Name?.match(/^\s*(\d{3})\b/)?.[1] || '').trim()
      if (n) roomNo.set(r.id, n)
    }
  }
  return orgs
    .map((r) => ({
      name: r.fields.Name!,
      rooms: r.fields['Room #']?.length
        ? r.fields['Room #']!.map(String)
        : ((r.fields.Rooms || []).map((id) => roomNo.get(id)).filter(Boolean) as string[]),
    }))
    .filter((o) => o.rooms.length)
}

export async function OfficeBoard() {
  const list = await settle('offices', joinedOffices())
  if (!list?.length) return null
  const roomNum = (o: OfficeOrg) => Math.min(...o.rooms.map((x) => parseInt(x.match(/\d+/)?.[0] ?? '9999', 10)))
  // Top floor first, like a lobby directory; rooms ascend within a floor and
  // orgs with no room number go last.
  const floorOf = (o: OfficeOrg) => (roomNum(o) === 9999 ? -1 : Math.floor(roomNum(o) / 100))
  const sorted = [...list].sort(
    (a, b) => floorOf(b) - floorOf(a) || roomNum(a) - roomNum(b) || a.name.localeCompare(b.name)
  )
  const rows: React.ReactNode[] = []
  let floor = ''
  for (const o of sorted) {
    const n = roomNum(o)
    const f = n === 9999 ? 'Other' : `${Math.floor(n / 100) * 100}s`
    if (f !== floor) {
      floor = f
      rows.push(
        <div className="row fl" key={`fl-${f}`}>
          <span>— {f} —</span>
          <span></span>
        </div>
      )
    }
    const rooms = [...o.rooms].sort((a, b) => parseInt(a) - parseInt(b))
    rows.push(
      <div className="row" key={o.name}>
        <span>{o.name}</span>
        <span>{rooms.join(', ')}</span>
      </div>
    )
  }
  return (
    <>
      <h4>1680 · OFFICES</h4>
      {rows}
    </>
  )
}

// ---------- Plaza (Floor 1) photos ----------

type PlazaPhoto = { full: string; grid: string; w: number; h: number; name: string }

const photoAlt = (filename: string) =>
  filename
    .replace(/\.[a-z]+$/i, '')
    .replace(/^DSCF\d+-?/i, '')
    .replace(/(^|-)(pixelated|edit-proof|portrait|wide)\b/gi, '')
    .replace(/-/g, ' ')
    .trim() || 'An event in the Plaza'

/** The "Floor 1" record in the Airtable Floors table, as on /plaza. */
export async function getPlaza(): Promise<{ photos: PlazaPhoto[]; desc: string | null } | null> {
  return settle(
    'Floor 1 photos',
    (async () => {
      const records = await getRecords<{
        Name?: string
        Description?: string
        Images?: {
          url: string
          filename: string
          width?: number
          height?: number
          thumbnails?: Record<string, { url: string }>
        }[]
      }>(Tables.Floors, {})
      const floor = records.find((r) => (r.fields.Name || '').replace(/\D/g, '') === '1')
      const photos = (floor?.fields.Images ?? []).map((i) => ({
        full: i.thumbnails?.full?.url || i.url,
        grid: i.thumbnails?.large?.url || i.thumbnails?.full?.url || i.url,
        w: i.width || 1600,
        h: i.height || 1200,
        name: i.filename,
      }))
      return { photos, desc: floor?.fields.Description?.trim() || null }
    })()
  )
}

/** Hero photo for Events Hosting: a wide shot of an event, preferring the audience photos. */
export function PlazaHero({ photos }: { photos: PlazaPhoto[] }) {
  const wide = photos.filter((x) => x.w > x.h)
  const hero =
    wide.find((x) => /audience-wide/i.test(x.name)) ||
    wide.find((x) => /audience|room-in-use/i.test(x.name)) ||
    wide[0] ||
    photos[0]
  return <img src={hero.full} alt={photoAlt(hero.name)} />
}

export function PlazaGrid({ photos }: { photos: PlazaPhoto[] }) {
  return (
    <>
      {photos.map((x) => (
        <a key={x.full} href={x.full} target="_blank" rel="noopener">
          <img src={x.grid} width={x.w} height={x.h} loading="lazy" alt={photoAlt(x.name)} />
        </a>
      ))}
    </>
  )
}

// ---------- people directory (/people) ----------

const External = ({ url, children }: { url: string; children: React.ReactNode }) => (
  <a href={formatUrl(url)} target="_blank" rel="noopener">
    {children}
  </a>
)

function PersonCard({ p, label, showLabel = true }: { p: Person; label: string; showLabel?: boolean }) {
  const ph = photoUrl(p)
  const initials = p.name
    .split(/\s+/)
    .map((w) => w[0] || '')
    .join('')
    .slice(0, 2)
    .toUpperCase()
  const work = p.workThing ? (p.workThingUrl ? <External url={p.workThingUrl}>{p.workThing}</External> : p.workThing) : null
  const fun = p.funThing ? (p.funThingUrl ? <External url={p.funThingUrl}>{p.funThing}</External> : p.funThing) : null
  return (
    <div className="m" data-g={label}>
      {ph ? (
        <img src={ph} alt={p.name} loading="lazy" />
      ) : (
        <span className="ini" aria-hidden="true">
          {initials}
        </span>
      )}
      <p>
        {label && showLabel && <small>{label}</small>}
        {p.website ? (
          <External url={p.website}>
            <b>{p.name}</b>
          </External>
        ) : (
          <b>{p.name}</b>
        )}
        {(work || fun) && <Into work={work} fun={fun} />}
      </p>
    </div>
  )
}

/** Same groups as the old /people page (buildDirectoryData), with Members
    placed before Offices. Staff cards come from the Staff table. */
export async function PeopleDirectory() {
  const [d, staffRows] = await Promise.all([directoryData(), settle('staff', staffFromAirtable())])
  if (!d)
    return (
      <p style={{ textAlign: 'center' }}>The directory is unavailable right now. Please try again in a few minutes.</p>
    )
  const { sections } = buildDirectoryData(d.people, d.orgs, d.programs, d.staff)
  const order = (t: string) => (t === 'Offices' ? 2 : t === 'Members' ? 1 : 0)
  const orgLabel = (p: Person) => {
    const org = p.org?.[0] ? d.orgs.get(p.org[0]) : undefined
    return org && !org.stealth && org.name ? org.name : ''
  }
  return (
    <>
      {staffRows?.length ? (
        <>
          <h2 className="dir-sec">Staff</h2>
          <div className="dg-grp">
            <div className="staff">
              <StaffList staff={staffRows} />
            </div>
          </div>
        </>
      ) : null}
      {[...sections]
        .sort((a, b) => order(a.title) - order(b.title))
        .map((s) => {
          if (s.type === 'grouped-section' && s.groups.length)
            return (
              <Fragment key={s.title}>
                <h2 className="dir-sec">{s.title}</h2>
                {s.groups.map((g) => (
                  <div className="dg-grp" key={g.id}>
                    <div className="grp">
                      <span>
                        {g.name} · {g.people.length}
                      </span>
                      {g.rooms?.length ? <span className="rm">{g.rooms.join(', ')}</span> : null}
                    </div>
                    <div className="mem">
                      {g.people.map((p) => (
                        <PersonCard key={p.id} p={p} label={g.name} showLabel={false} />
                      ))}
                    </div>
                  </div>
                ))}
              </Fragment>
            )
          if (s.type === 'person-section' && s.people.length)
            return (
              <Fragment key={s.title}>
                <h2 className="dir-sec">{s.title}</h2>
                <div className="dg-grp">
                  <div className="grp">
                    <span>Members · {s.people.length}</span>
                  </div>
                  <div className="mem">
                    {s.people.map((p) => (
                      <PersonCard key={p.id} p={p} label={orgLabel(p)} />
                    ))}
                  </div>
                </div>
              </Fragment>
            )
          return null
        })}
    </>
  )
}
