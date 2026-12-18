# G2-design pages

The public pages below use the "G2" design: monospace type, navy/white
palette with orange (`#E8983C`) buttons and accents, and a light/dark switch.

| Route | File | Live data (Airtable) |
|-------|------|----------------------|
| `/` | `app/page.tsx` | Next 5 events, member count, Staff table, 20 random members, Joined orgs with rooms |
| `/membership` | `app/membership/page.tsx` | – |
| `/gef` | `app/gef/page.tsx` | – (interest form posts to `/gef/api/submit`) |
| `/offices` | `app/offices/page.tsx` | – |
| `/events-hosting` | `app/events-hosting/page.tsx` | Floor 1 (Plaza) photos and description from the Floors table |
| `/people` | `app/people/page.tsx` | Directory: Staff, Programs, Members, Offices |

Shared code lives in `app/components/g2/`:

- `G2Shell.tsx` – wrapper for every G2 page. Applies the saved light/dark
  theme (`localStorage["mox-theme"]` → `data-theme` on `<html>`) before paint.
- `g2-*.css` – the design's styles, **scoped to `.g2`** (plus `.g2-sub`,
  `.g2-gef`/`.g2-offices`/`.g2-eh`, `.g2-people`) so they never reach the
  portal or other pages. `g2-shell.css` restores browser defaults that the
  Tailwind reset removes, inside the wrapper only.
- `data.tsx` – server components that read Airtable. Each section renders
  nothing if its fetch fails, so one bad table doesn't break a page.
  - Staff cards come from every row of the **Staff** table with a title or
    email, whatever the person's member Status.
  - The homepage offices board lists **Orgs** with Status "Joined" and a room.
    If a linked room's `Room #` is blank, the 3-digit number at the start of the
    room's Name is used.
- `G2Behavior.tsx`, `g2-effects.ts`, `led-board.ts` – client behaviors attached
  to the server-rendered markup: hero drawing layout, elevator floor nav, the
  LED events board, GEF form submit, Events Hosting type picker, People search.
- `Lightbox.tsx` – click a photo to enlarge it; click outside or press Esc.
- `ThemeButton.tsx` – the light/dark switch.

These pages are excluded from the floating portal button (`PortalNav`)
because they have their own Login button. The root layout's Google fonts are
set to `preload: false`; G2 pages load no web fonts at all.
