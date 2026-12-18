import type { Metadata } from 'next'
import G2Shell from '../components/g2/G2Shell'
import ThemeButton from '../components/g2/ThemeButton'

export const metadata: Metadata = {
  title: 'Mox Memberships',
  description: 'Memberships at Mox, a community space and incubator at 1680 Mission Street in San Francisco.',
}

/** Membership tiers. Replaces the old redirect to the Notion memberships page. */
export default function Page() {
  const themeButton = <ThemeButton />
  return (
    <G2Shell page="membership">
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
          <span className="floor">Memberships</span>
          <h1>Mox Memberships</h1>
          <h2 className="free-now">Mox memberships free until January 31st</h2>
          <p className="lead">
            Mox is a mission-driven community space and incubator at{" "}
            <a href="https://maps.google.com/?q=Mox+1680+Mission+St+San+Francisco">1680 Mission Street</a>
            {" "}in San Francisco. We bring together researchers, founders, and builders working on AI safety and other important problems. Mox combines focused workspace with events, programs, and a community where people can meet, exchange ideas, and build alongside one another.
          </p>
          <p className="lead">
            Members use Mox as a 24/7 home base for individual work and collaboration. The three workspace options below are based on how much dedicated space you need.
          </p>
          <div className="mp-ctas">
            <a className="btn solid" href="/apply">Apply for membership</a>
            <a className="btn line" href="mailto:robin@moxsf.com?subject=Private%20office%20at%20Mox">Ask about a private office</a>
          </div>
        </header>
        <section className="mp-sec" aria-labelledby="h-access">
          <span className="floor">
            <b>1</b>
            Access and community
          </span>
          <h2 id="h-access" className="vh">Access and community</h2>
          <ul className="perks">
            <li>
              <b>24/7 workspace access</b>
              <span>for Core, Resident, and Office members.</span>
            </li>
            <li>
              <b>Complimentary snacks and drinks</b>
              <span>plus members-only dinners and events.</span>
            </li>
            <li>
              <b>Guest passes</b>
              <span>to bring your friends to Mox.</span>
            </li>
            <li>
              <b>Shared community</b>
              <span>of researchers, founders, and mission-driven teams.</span>
            </li>
          </ul>
        </section>
        <section className="mp-sec" aria-labelledby="h-tiers">
          <span className="floor">
            <b>2</b>
            Choose your workspace
          </span>
          <h2 id="h-tiers" className="vh">Choose your workspace</h2>
          <p className="sub">
            Core offers shared desks and a flexible home base. Resident adds a dedicated desk, monitor, storage, and a business address. Office gives a team its own dedicated office while keeping the benefits of the Mox community.
          </p>
          <div className="tiers">
            <article className="tier">
              <span className="kind">Shared desk</span>
              <h3>Core</h3>
              <ul>
                <li>24/7 access</li>
                <li>Snacks, drinks, members-only dinners and events</li>
                <li>2 guest passes per week</li>
                <li>Shared desks; no assigned storage</li>
              </ul>
              <a className="btn solid" href="/apply">Apply for Core</a>
            </article>
            <article className="tier">
              <span className="kind">Dedicated desk</span>
              <h3>Resident</h3>
              <p className="price">
                <b>$850</b>
                /mo{" "}
                <small>quarterly plan</small>
              </p>
              <p className="alt">$995/mo month to month</p>
              <ul>
                <li>24/7 access</li>
                <li>Snacks, drinks, members-only dinners and events</li>
                <li>4 guest passes per week</li>
                <li>Dedicated desk, monitor, and storage</li>
                <li>Package delivery and business address</li>
              </ul>
              <a className="btn solid" href="/apply">Apply for Resident</a>
            </article>
            <article className="tier">
              <span className="kind">Dedicated office</span>
              <h3>Office</h3>
              <ul>
                <li>24/7 access</li>
                <li>Snacks, drinks, members-only dinners and events</li>
                <li>6 guest passes per week, per person</li>
                <li>Dedicated desks, monitors, and storage</li>
                <li>Package delivery and business address</li>
              </ul>
              <a className="btn line" href="mailto:robin@moxsf.com?subject=Private%20office%20at%20Mox">Ask about an office</a>
            </article>
          </div>
          <div className="tbl-wrap">
            <table className="cmp">
              <caption className="vh">Compare memberships</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Core · shared desk</th>
                  <th scope="col">Resident · dedicated desk</th>
                  <th scope="col">Office · dedicated office</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">24/7 access</th>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <th scope="row">Complimentary snacks and drinks</th>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <th scope="row">Members-only dinners and events</th>
                  <td>✓</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
                <tr>
                  <th scope="row">Guest passes</th>
                  <td>2 per week</td>
                  <td>4 per week</td>
                  <td>6 per week, per person</td>
                </tr>
                <tr>
                  <th scope="row">Desk, monitor, and onsite storage</th>
                  <td>Shared desks; no assigned storage</td>
                  <td>Dedicated desk, monitor, and storage</td>
                  <td>Dedicated desks, monitors, and storage</td>
                </tr>
                <tr>
                  <th scope="row">Package delivery and business address</th>
                  <td>—</td>
                  <td>✓</td>
                  <td>✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="mp-sec mp-join" aria-labelledby="h-join">
          <span className="floor">
            <b>3</b>
            Join Mox
          </span>
          <h2 id="h-join">Join Mox</h2>
          <p className="sub">
            We curate membership for people who want to do focused work and contribute to a thoughtful, collaborative community.
          </p>
          <div className="mp-ctas">
            <a className="btn solid" href="/apply">Apply for an individual membership</a>
            <a className="btn line" href="mailto:robin@moxsf.com?subject=Private%20office%20at%20Mox">Discuss a private office</a>
          </div>
          <p className="sub" style={{marginTop: "22px"}}>
            Questions? Contact{" "}
            <a href="mailto:jen@moxsf.com">jen@moxsf.com</a>
          </p>
        </section>
      </main>
      <footer>
        <a href="https://manifund.org/">A project of Manifund</a>
        {" "}·{" "}
        <a href="/donate">Donate</a>
      </footer>
    </G2Shell>
  )
}
