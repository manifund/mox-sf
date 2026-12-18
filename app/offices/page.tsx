import type { Metadata } from 'next'
import G2Shell from '../components/g2/G2Shell'
import ThemeButton from '../components/g2/ThemeButton'

export const metadata: Metadata = {
  title: 'Office Space | Mox',
}

/** Private offices and dedicated desks. */
export default function Page() {
  const themeButton = <ThemeButton />
  return (
    <G2Shell page="offices">
      <div className="col top">
        <a className="l" href="/#offices">Who's here</a>
        <a className="l" href="#faq">FAQ</a>
        {themeButton}
        <a className="btn solid" href="/portal/login" style={{padding: "8px 14px"}}>Login</a>
      </div>
      <main className="col mp">
        <a className="mp-home" href="/" aria-label="Mox home">
          <span className="logo" aria-hidden="true"></span>
        </a>
        <header className="mp-hero">
          <span className="floor">Offices</span>
          <h1>Office Space at Mox</h1>
          <p className="lead" style={{textAlign: "center"}}>
            Build your team in San Francisco’s densest concentration of AI researchers and mission-driven builders.
          </p>
          <p className="lead" style={{textAlign: "center", color: "var(--ink-2)"}}>
            Mox offers private offices and dedicated desk space for teams working on AI safety, frontier technology, and important problems.
          </p>
          <div className="mp-ctas">
            <a className="btn solid" href="https://airtable.com/appkHZ2UvU6SouT5y/pagUHw8dM9CX2W6h1/form">Express interest in an office</a>
          </div>
        </header>
        <section className="mp-sec" aria-labelledby="h-opts">
          <span className="floor">
            <b>1</b>
            Ways to work here
          </span>
          <h2 id="h-opts" className="vh">Ways to work here</h2>
          <div className="opts">
            <article className="opt">
              <img src="/images/005.jpg" alt="Private office at Mox" />
              <div className="ob">
                <span className="kind">Teams of 4–8</span>
                <h3>Private Offices</h3>
                <p className="lede">
                  For teams who need dedicated, secure workspace. A focused environment that keeps you connected to Mox’s broader community.
                </p>
                <ul className="chk">
                  <li>Lockable private office space</li>
                  <li>Desks and monitors for your team</li>
                  <li>24/7 building access</li>
                  <li>Shared meeting rooms and call booths</li>
                  <li>Kitchen access with subsidized meals through Forkable</li>
                  <li>Full member benefits (gym access, community events, coworking areas)</li>
                  <li>High-speed internet and utilities</li>
                </ul>
                <p className="fit">
                  <b>Good fit for:</b>
                  {" "}early-stage startups, research teams, organizations needing IP security or private workspace.
                </p>
                <a className="btn solid" href="https://airtable.com/appkHZ2UvU6SouT5y/pagUHw8dM9CX2W6h1/form">Express interest</a>
              </div>
            </article>
            <article className="opt">
              <img src="/images/003.jpg" alt="Dedicated desks at Mox" />
              <div className="ob">
                <span className="kind">Individuals and small teams</span>
                <h3>Dedicated Desks</h3>
                <p className="price">
                  <b>$850</b>
                  /mo per desk{" "}
                  <small>quarterly plan · $995/mo month to month</small>
                </p>
                <p className="lede">Your own desk with a monitor, while staying embedded in Mox’s collaborative environment.</p>
                <ul className="chk">
                  <li>Your own desk with monitor</li>
                  <li>24/7 access to your desk and coworking areas</li>
                  <li>Shared meeting rooms and call booths</li>
                  <li>Kitchen access with subsidized meals through Forkable</li>
                  <li>Full member benefits (gym access, community events)</li>
                  <li>High-speed internet</li>
                </ul>
                <p className="fit">
                  That’s our{" "}
                  <a href="/membership">Resident membership</a>
                  .{" "}
                  <b>Good fit for:</b>
                  {" "}consultants, researchers, small teams, remote workers establishing SF presence.
                </p>
                <a className="btn solid" href="/membership">See memberships</a>
              </div>
            </article>
            <article className="opt">
              <img src="/images/021.jpg" alt="A room set up for a cohort at Mox" />
              <div className="ob">
                <span className="kind">Cohorts of 10–25</span>
                <h3>Cohorts &amp; Programs</h3>
                <p className="lede">
                  We host incubation programs, fellowships, and short-term cohorts, including programs from PIBBSS, Seldon, and Catalyze Impact.
                </p>
                <ul className="chk">
                  <li>Dedicated desk space with monitors for your cohort</li>
                  <li>Private office(s) for program staff or advisor sessions</li>
                  <li>Shared meeting rooms for workshops and group sessions</li>
                  <li>Lunch and dinner catering through Forkable</li>
                  <li>Integration with Mox’s broader community</li>
                  <li>Flexible arrangements for program duration</li>
                </ul>
                <a className="btn line" href="mailto:robin@moxsf.com?subject=Hosting%20a%20cohort%20at%20Mox">Talk to us about a cohort</a>
              </div>
            </article>
          </div>
        </section>
        <section className="mp-sec" aria-labelledby="h-diff">
          <span className="floor">
            <b>2</b>
            What makes Mox different
          </span>
          <h2 id="h-diff" className="vh">What makes Mox different</h2>
          <ul className="perks three-up">
            <li>
              <b>Community over amenities</b>
              <span>
                We’re not trying to be WeWork. Mox is mission-driven, with subsidized pricing that prioritizes bringing together people working on important problems.
              </span>
            </li>
            <li>
              <b>Network effects</b>
              <span>
                Work alongside AI safety researchers, policy experts, and ambitious founders. Regular programming, speaker events, and organic conversations create opportunities you won’t find at traditional coworking spaces.
              </span>
            </li>
            <li>
              <b>Mission alignment</b>
              <span>
                We focus on AI safety, frontier technology, climate resilience, and governance. If you’re working on something that matters, you’ll find your people here.
              </span>
            </li>
          </ul>
        </section>
        <section className="mp-sec" id="faq" aria-labelledby="h-faq">
          <span className="floor">
            <b>3</b>
            FAQs
          </span>
          <h2 id="h-faq" className="vh">FAQs</h2>
          <div className="faq">
            <details open>
              <summary>Can I customize my office setup?</summary>
              <p>
                Yes, within reason. We accommodate teams working with hardware, prototyping equipment, or specialized needs.
              </p>
            </details>
            <details>
              <summary>What’s the commitment period?</summary>
              <p>
                Office contracts are 90-day rolling: you’re billed monthly and agree to give 3 months’ notice before moving out, plus a 1-month deposit. For teams wanting longer-term stability, we can discuss annual commitments.
              </p>
            </details>
            <details>
              <summary>Do you offer tours?</summary>
              <p>
                We give tours to teams we think are a strong fit, after they fill out the office interest form. In the meantime, our{" "}
                <a href="/events">open events</a>
                {" "}are a good way to see the space and meet the community.
              </p>
            </details>
            <details>
              <summary>Who should I talk to?</summary>
              <p>
                Reach out to Robin Goins at{" "}
                <a href="mailto:robin@moxsf.com">robin@moxsf.com</a>
                {" "}to ask a question or set up a tour.
              </p>
            </details>
          </div>
        </section>
        <section className="mp-sec mp-join" aria-labelledby="h-ready">
          <span className="floor">
            <b>4</b>
            Ready to join?
          </span>
          <h2 id="h-ready">Ready to join?</h2>
          <div className="mp-ctas">
            <a className="btn solid" href="https://airtable.com/appkHZ2UvU6SouT5y/pagUHw8dM9CX2W6h1/form">Express interest in an office</a>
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
