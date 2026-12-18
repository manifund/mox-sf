import './g2-shell.css'
import './g2-base.css'
import './g2-sub.css'
import './g2-detail.css'
import './g2-people.css'
import Lightbox from './Lightbox'
import G2Behavior, { type G2Feature } from './G2Behavior'

// Runs before the page paints: apply the saved light/dark choice and mark
// that scripts are available (the G2 CSS keys some motion off `.js`).
const THEME_INIT = `try{var t=localStorage.getItem("mox-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}document.documentElement.classList.add("js")`

export type G2Page = 'home' | 'membership' | 'gef' | 'offices' | 'eh' | 'people'

/** Wrapper for the G2-design pages. All G2 styles are scoped to `.g2`, so they
    never touch the portal or other pages. */
export default function G2Shell({
  page,
  features = [],
  children,
}: {
  page: G2Page
  features?: G2Feature[]
  children: React.ReactNode
}) {
  const cls = ['g2', page === 'home' ? '' : 'g2-sub', `g2-${page}`].filter(Boolean).join(' ')
  return (
    <div className={cls}>
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      {children}
      <Lightbox />
      <G2Behavior features={features} />
    </div>
  )
}
