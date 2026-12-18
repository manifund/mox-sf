'use client'

/** Light/dark switch. The choice is stored in localStorage ("mox-theme") and
    applied as data-theme on <html> by the inline script in G2Shell. */
export default function ThemeButton() {
  const toggle = () => {
    const r = document.documentElement
    const dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    const t = dark ? 'light' : 'dark'
    r.dataset.theme = t
    try {
      localStorage.setItem('mox-theme', t)
    } catch {}
  }
  return (
    <button className="theme" id="theme" type="button" aria-label="Switch between light and dark" onClick={toggle}>
      <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="4.2"></circle>
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"></path>
      </svg>
      <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"></path>
      </svg>
    </button>
  )
}
