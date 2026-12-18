/* Small DOM behaviors for the G2 pages. The pages are server-rendered; these
   attach to that markup after load (as the original G2 scripts did) and each
   returns a cleanup function for client-side navigation. */

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Homepage elevator: floor buttons, up/down arrows, current-floor label. */
export function setupElevator(root: HTMLElement): () => void {
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('.elevator a'))
  const lbl = root.querySelector<HTMLElement>('#flbl')
  const secs = Array.from(root.querySelectorAll<HTMLElement>('section[data-floor]'))
  const up = root.querySelector<HTMLButtonElement>('#aup')
  const dn = root.querySelector<HTMLButtonElement>('#adn')
  if (!lbl || !up || !dn) return () => {}
  let cur = 0
  let lastY = scrollY
  let t: ReturnType<typeof setTimeout> | undefined

  const update = () => {
    const mid = scrollY + innerHeight * 0.5
    let f = 0
    let n = 'Lobby'
    secs.forEach((s) => {
      if (s.getBoundingClientRect().top + scrollY <= mid) {
        f = Number(s.dataset.floor)
        n = s.dataset.name || n
      }
    })
    cur = f
    links.forEach((a) => a.classList.toggle('on', Number(a.dataset.f) === f))
    lbl.textContent = n
  }
  const floorTop = (f: number) => (f <= 0 ? 0 : secs[f - 1].getBoundingClientRect().top + scrollY - 24)
  const go = (f: number) => {
    f = Math.max(0, Math.min(secs.length, f))
    scrollTo({ top: floorTop(f), behavior: reducedMotion() ? 'auto' : 'smooth' })
  }
  // Up moves up the page (toward floor 1); down moves down it.
  const onUp = () => go(cur - 1)
  const onDown = () => go(cur + 1)
  const direction = () => {
    const y = scrollY
    if (Math.abs(y - lastY) > 2) {
      up.classList.toggle('lit', y < lastY)
      dn.classList.toggle('lit', y > lastY)
      clearTimeout(t)
      t = setTimeout(() => {
        up.classList.remove('lit')
        dn.classList.remove('lit')
      }, 500)
    }
    lastY = y
  }
  const onScroll = () => {
    update()
    direction()
  }
  up.addEventListener('click', onUp)
  dn.addEventListener('click', onDown)
  addEventListener('scroll', onScroll, { passive: true })
  update()
  return () => {
    clearTimeout(t)
    up.removeEventListener('click', onUp)
    dn.removeEventListener('click', onDown)
    removeEventListener('scroll', onScroll)
  }
}

/** Homepage hero: size and place the building drawing, draw in the "who we
    gather" labels, and show the elevator once past the hero. */
export function setupHero(root: HTMLElement): () => void {
  const txt = root.querySelector<HTMLElement>('.hero .in')
  const el = root.querySelector<HTMLElement>('.elevator')
  const hero = root.querySelector<HTMLElement>('.hero')
  if (!txt || !el || !hero) return () => {}

  // Measured in page coordinates (as if scrolled to the top), so the drawing
  // is sized correctly even when the page loads scrolled down, e.g. after a
  // refresh on /#offices.
  const layout = () => {
    hero.style.minHeight = innerHeight - (hero.getBoundingClientRect().top + scrollY) + 'px'
    const top = txt.getBoundingClientRect().bottom + scrollY + 18
    const room = innerHeight - top - 14
    const ph = innerWidth < 700
    const w = Math.min(innerWidth * (ph ? 0.56 : 0.96), 1100, (room * 690) / 600, ph ? 1e9 : (innerWidth - 40) / 2.45)
    const parentTop = (hero.parentNode as HTMLElement).getBoundingClientRect().top + scrollY
    const t = top + Math.max(0, (room - (w * 600) / 690) / 2) - parentTop
    root.style.setProperty('--bw', w + 'px')
    root.style.setProperty('--bt', t + 'px')
  }
  const onScroll = () => {
    const p = Math.min(1, scrollY / (innerHeight * 0.8))
    el.classList.toggle('show', p > 0.6)
  }
  // Phones change the height while scrolling (address bar); only re-measure
  // then if at the top or the width actually changed.
  let lastW = innerWidth
  const onResize = () => {
    if (scrollY < 5 || innerWidth !== lastW) layout()
    lastW = innerWidth
  }
  layout()
  onScroll()
  const labels = setTimeout(() => {
    root.querySelectorAll('.dg').forEach((d) => d.classList.add('on'))
  }, reducedMotion() ? 0 : 650)
  // Sections are simply shown; no reveal-on-scroll.
  root.querySelectorAll('.rv').forEach((e) => e.classList.add('in'))
  addEventListener('resize', onResize)
  addEventListener('scroll', onScroll, { passive: true })
  return () => {
    clearTimeout(labels)
    removeEventListener('resize', onResize)
    removeEventListener('scroll', onScroll)
  }
}

/** GEF interest form: posts to /gef/api/submit and shows the result. */
export function setupGefForm(root: HTMLElement): () => void {
  const f = root.querySelector<HTMLFormElement>('#gef-form')
  const msg = f?.querySelector<HTMLElement>('.g-msg')
  const btn = f?.querySelector<HTMLButtonElement>('button')
  if (!f || !msg || !btn) return () => {}
  let busy = false
  const fail = (text: string) => {
    msg.textContent = text
    btn.disabled = false
    btn.textContent = 'Submit interest'
  }
  const onSubmit = async (e: SubmitEvent) => {
    e.preventDefault()
    if (busy) return
    busy = true
    btn.disabled = true
    btn.textContent = 'Sending...'
    msg.textContent = 'Sending your interest...'
    try {
      const r = await fetch('/gef/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(f).entries())),
      })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) {
        fail(d.error || 'Something went wrong. Please try again in a moment.')
        return
      }
      f.reset()
      btn.textContent = 'Interest sent'
      msg.textContent = 'Thanks! Your interest is on its way. We’ll be in touch about next steps.'
    } catch {
      fail('Could not reach the server. Please try again in a moment.')
    } finally {
      busy = false
    }
  }
  f.addEventListener('submit', onSubmit)
  return () => f.removeEventListener('submit', onSubmit)
}

/** Events Hosting: the event-type picker filters past events, spaces and amenities. */
export function setupEventPicker(root: HTMLElement): () => void {
  let cur: string | null = null
  const btns = Array.from(root.querySelectorAll<HTMLElement>('.et-b'))
  const clr = root.querySelector<HTMLElement>('.et-clear')
  const clrBtn = clr?.querySelector('button')
  if (!clr || !clrBtn) return () => {}
  const apply = () => {
    btns.forEach((b) => {
      const on = b.dataset.t === cur
      b.setAttribute('aria-selected', String(on))
      b.classList.toggle('on', on)
    })
    clr.hidden = !cur
    root.querySelectorAll<HTMLElement>('.past article,.spc article,.spaces .row[data-t]').forEach((el) => {
      el.hidden = !!cur && (el.dataset.t || '').split(' ').indexOf(cur) < 0
    })
    root.querySelectorAll<HTMLElement>('ul.am').forEach((u) => {
      u.hidden = u.dataset.t !== (cur || 'all')
    })
  }
  const handlers = btns.map((b) => {
    const h = () => {
      cur = cur === b.dataset.t ? null : b.dataset.t || null
      apply()
    }
    b.addEventListener('click', h)
    return () => b.removeEventListener('click', h)
  })
  const onClear = () => {
    cur = null
    apply()
  }
  clrBtn.addEventListener('click', onClear)
  return () => {
    handlers.forEach((off) => off())
    clrBtn.removeEventListener('click', onClear)
  }
}

/** People page: filter the directory as you type. */
export function setupPeopleSearch(root: HTMLElement): () => void {
  const q = root.querySelector<HTMLInputElement>('#dir-q')
  const n = root.querySelector<HTMLElement>('#dir-n')
  if (!q || !n) return () => {}
  const cards = Array.from(root.querySelectorAll<HTMLElement>('.dir .m,.dir .sc'))
  const groups = Array.from(root.querySelectorAll<HTMLElement>('.dir .dg-grp'))
  const run = () => {
    const t = q.value.trim().toLowerCase()
    let shown = 0
    cards.forEach((c) => {
      const hit =
        !t || (c.textContent || '').toLowerCase().includes(t) || (c.dataset.g || '').toLowerCase().includes(t)
      c.hidden = !hit
      if (hit) shown++
    })
    groups.forEach((g) => {
      g.hidden = !g.querySelector('.m:not([hidden]),.sc:not([hidden])')
    })
    n.textContent = t ? `${shown} match${shown === 1 ? '' : 'es'}` : ''
  }
  q.addEventListener('input', run)
  return () => q.removeEventListener('input', run)
}
