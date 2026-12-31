import { beforeEach, describe, expect, it, vi } from 'vitest'
import { DELETE, POST } from './route'

const m = vi.hoisted(() => ({
  session: vi.fn(), record: vi.fn(), subs: vi.fn(), update: vi.fn(),
  discord: vi.fn(), email: vi.fn(),
}))
vi.mock('@/app/lib/session', () => ({ getSession: m.session }))
vi.mock('@/app/lib/airtable', () => ({ getRecord: m.record, Tables: { People: 'People' } }))
vi.mock('@/app/lib/stripe', () => ({
  stripe: { subscriptions: { list: m.subs, update: m.update } },
}))
vi.mock('@/app/lib/discord', () => ({
  sendChannelMessage: m.discord, DISCORD_CHANNELS: { NOTIFICATIONS: 'staff' },
}))
vi.mock('@/app/lib/email', () => ({ sendEmail: m.email }))

const sub = (id: string, status: string, over = {}) => ({
  id, status, pause_collection: null,
  items: { data: [{ price: { product: 'prod_other' } }] }, ...over,
})
// Behaves like stripe.subscriptions.list: honours an optional status filter.
type Sub = ReturnType<typeof sub>
const listing = (subs: Sub[]) => async (p: { status?: string }) =>
  ({ data: p.status ? subs.filter((s) => s.status === p.status) : subs })
const pauseRequest = () => new Request('https://moxsf.com/portal/api/pause-subscription', {
  method: 'POST', body: JSON.stringify({ reason: 'travelling' }),
})

beforeEach(() => {
  vi.resetAllMocks()
  m.session.mockResolvedValue({ isLoggedIn: true, userId: 'recMember' })
  m.record.mockResolvedValue({
    id: 'recMember',
    fields: { Email: 'member@example.com', Name: 'Test Member', 'Stripe Customer ID': 'cus_test' },
  })
  m.update.mockResolvedValue({})
})

describe('POST /portal/api/pause-subscription', () => {
  it('pauses a trialing subscription (free-through-2026 promo members)', async () => {
    m.subs.mockImplementation(listing([sub('sub_trial', 'trialing')]))
    const res = await POST(pauseRequest())
    expect(res.status).toBe(200)
    expect(m.update).toHaveBeenCalledWith('sub_trial', expect.objectContaining({
      pause_collection: expect.objectContaining({ behavior: 'void' }),
    }))
  })

  it('pauses the live subscription, not an older canceled one', async () => {
    m.subs.mockImplementation(listing([sub('sub_old', 'canceled'), sub('sub_live', 'active')]))
    expect((await POST(pauseRequest())).status).toBe(200)
    expect(m.update).toHaveBeenCalledWith('sub_live', expect.anything())
  })

  it('returns 404 when the member has no live subscription', async () => {
    m.subs.mockImplementation(listing([sub('sub_old', 'canceled')]))
    expect((await POST(pauseRequest())).status).toBe(404)
    expect(m.update).not.toHaveBeenCalled()
  })
})

describe('DELETE /portal/api/pause-subscription', () => {
  it('resumes the paused live subscription even when a canceled one is listed first', async () => {
    m.subs.mockImplementation(listing([
      sub('sub_old', 'canceled'),
      sub('sub_paused', 'trialing', { pause_collection: { behavior: 'void' } }),
    ]))
    expect((await DELETE()).status).toBe(200)
    expect(m.update).toHaveBeenCalledWith('sub_paused', expect.objectContaining({
      pause_collection: null,
    }))
  })
})
