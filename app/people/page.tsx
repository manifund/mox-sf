import type { Metadata } from 'next'
import G2Shell from '../components/g2/G2Shell'
import ThemeButton from '../components/g2/ThemeButton'
import { MemberCount, PeopleDirectory } from '../components/g2/data'

export const metadata: Metadata = {
  title: 'People | Mox',
}

export const revalidate = 300

/** Member directory, live from Airtable. */
export default async function Page() {
  const themeButton = <ThemeButton />
  const memberCount = <MemberCount />
  const directory = <PeopleDirectory />
  return (
    <G2Shell page="people" features={['peopleSearch']}>
      <div className="col top">
        <a className="l" href="/#offices">Offices</a>
        <a className="l" href="/#space">The Space</a>
        <a className="l" href="/#humans">Mox Humans</a>
        {themeButton}
        <a className="btn solid" href="/portal/login" style={{padding: "8px 14px"}}>Login</a>
      </div>
      <main className="col mp">
        <a className="mp-home" href="/" aria-label="Mox home">
          <span className="logo" aria-hidden="true"></span>
        </a>
        <header className="mp-hero">
          <span className="floor">Mox Humans</span>
          <h1>People at Mox</h1>
          <p className="lead" style={{textAlign: "center"}}>
            <b>
              {memberCount}
            </b>
            {" "}members working on AI safety, frontier technology, and other important problems.
          </p>
          <div className="dir-tools">
            <label className="dir-search">
              <span>Search</span>
              <input id="dir-q" type="search" placeholder="Name, program, office, interest…" autoComplete="off" />
            </label>
            <span className="dir-n" id="dir-n" aria-live="polite"></span>
          </div>
        </header>
        <div className="dir">
          {directory}
        </div>
        <p className="dir-edit">
          Is this you?{" "}
          <a href="/portal/login">Edit your info →</a>
        </p>
      </main>
      <footer className="col">
        Mox · 1680 Mission Street, San Francisco · Questions?{" "}
        <a href="mailto:jen@moxsf.com">jen@moxsf.com</a>
      </footer>
    </G2Shell>
  )
}
