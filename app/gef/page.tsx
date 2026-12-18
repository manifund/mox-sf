import type { Metadata } from 'next'
import G2Shell from '../components/g2/G2Shell'
import ThemeButton from '../components/g2/ThemeButton'

export const metadata: Metadata = {
  title: 'Global Expert Fellowship | Mox',
  description:
    'A Global Expert Fellowship for international researchers, founders, and domain specialists building frontier technology projects at Mox in San Francisco.',
  openGraph: {
    title: 'Global Expert Fellowship | Mox',
    description: 'Bring your research or startup to SF for a season with the Mox community.',
    url: 'https://moxsf.com/gef',
    siteName: 'Mox SF',
    images: [{ url: '/images/014.jpg', width: 1920, height: 1440, alt: 'Mox community event' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Global Expert Fellowship | Mox',
    description: 'Bring your research or startup to SF for a season with the Mox community.',
    images: ['/images/014.jpg'],
  },
}

/** Global Expert Fellowship. The interest form posts to /gef/api/submit. */
export default function Page() {
  const themeButton = <ThemeButton />
  return (
    <G2Shell page="gef" features={['gefForm']}>
      <div className="col top">
        <a className="l" href="#room">The room</a>
        <a className="l" href="#fit">Fit</a>
        <a className="l" href="#path">Path</a>
        <a className="l" href="#apply">Apply</a>
        {themeButton}
        <a className="btn solid" href="/portal/login" style={{padding: "8px 14px"}}>Login</a>
      </div>
      <main className="col mp">
        <a className="mp-home" href="/" aria-label="Mox home">
          <span className="logo" aria-hidden="true"></span>
        </a>
        <header className="mp-hero">
          <span className="floor">Global Expert Fellowship</span>
          <h1>Bring your research or startup to SF for a season.</h1>
          <p className="lead" style={{textAlign: "center"}}>
            If you are outside the US and want your work closer to SF’s people, pace, and collaborators, the Global Expert Fellowship is for you.
          </p>
          <div className="mp-ctas">
            <a className="btn solid" href="#apply">Start with the interest form</a>
            <a className="btn line" href="#path">How it works</a>
          </div>
          <figure className="g-hero">
            <img src="/images/014.jpg" alt="A Mox community event" />
          </figure>
        </header>
        <section className="mp-sec" id="room" aria-labelledby="room-title">
          <span className="floor">
            <b>1</b>
            The room
          </span>
          <h2 id="room-title" className="g-h">Mox is a research-focused incubator and community space.</h2>
          <p className="sub">
            We gather AI safety researchers, policy experts, founders, writers, builders, and community organizers in San Francisco. The Global Expert Fellowship helps people from outside the US spend focused time at Mox, where ideas can move quickly from conversation to collaborators, venues, demos, and next steps.
          </p>
          <ul className="perks three-up">
            <li>
              <b>Peers</b>
              <span>who move quickly and take ideas seriously.</span>
            </li>
            <li>
              <b>Collaborators</b>
              <span>across research, startups, policy, and community building.</span>
            </li>
            <li>
              <b>A full week</b>
              <span>of member dinners, reading groups, talks, coworking days, and time to work.</span>
            </li>
          </ul>
          <div className="tiers g-num">
            <article className="tier">
              <span className="kind">01</span>
              <h3>Your own work</h3>
              <p>Research, build a company, incubate a project, or collaborate with organizations around Mox.</p>
            </article>
            <article className="tier">
              <span className="kind">02</span>
              <h3>Time at Mox</h3>
              <p>Fellows work from Mox at least three days in a typical week.</p>
            </article>
            <article className="tier">
              <span className="kind">03</span>
              <h3>Program support</h3>
              <p>Mox supports and supervises your fellowship as your host organization and incubator.</p>
            </article>
          </div>
          <div className="photos g-photos">
            <figure>
              <img src="/images/023.jpg" alt="People gathered around a whiteboard at Mox" />
              <figcaption>Events and talks</figcaption>
            </figure>
            <figure>
              <img src="/images/003.jpg" alt="A Mox coworking space" />
              <figcaption>Workspace in SF</figcaption>
            </figure>
            <figure>
              <img src="/images/021.jpg" alt="A room inside Mox" />
              <figcaption>Places to settle in</figcaption>
            </figure>
          </div>
        </section>
        <section className="mp-sec" id="fit" aria-labelledby="fit-title">
          <span className="floor">
            <b>2</b>
            Good fit
          </span>
          <h2 id="fit-title" className="g-h">Researchers and founders with a clear project for their time in SF.</h2>
          <div className="tiers g-num">
            <article className="tier">
              <h3>Relevant focus areas</h3>
              <p>
                Machine learning research, AI governance, biotech, biosecurity, entrepreneurship, fieldbuilding, animal welfare, and nearby frontier areas.
              </p>
            </article>
            <article className="tier">
              <h3>Many kinds of proof count</h3>
              <p>
                Share your side projects, prototypes, communities, papers, products, grants, public writing, or unusually useful things you have made.
              </p>
            </article>
            <article className="tier">
              <h3>A concrete plan</h3>
              <p>
                Bring a six-month or year-long research, startup, or incubation plan that makes sense specifically at Mox.
              </p>
            </article>
          </div>
        </section>
        <section className="mp-sec" id="path" aria-labelledby="path-title">
          <span className="floor">
            <b>3</b>
            How to apply
          </span>
          <h2 id="path-title" className="g-h">Start with a short interest form.</h2>
          <div className="board g-steps" role="list" aria-label="Application steps">
            <h4>FELLOWSHIP · PATH</h4>
            <div className="row" role="listitem">
              <span className="t">5 min</span>
              <span>
                <b>Interest form</b>
                Tell us about your background, proudest work, and what you want to build or research here.
              </span>
            </div>
            <div className="row" role="listitem">
              <span className="t">15 min</span>
              <span>
                <b>Conversation</b>
                A short conversation about your plans, your context, and what time at Mox would help with.
              </span>
            </div>
            <div className="row" role="listitem">
              <span className="t">1 hr</span>
              <span>
                <b>Full application</b>
                If the fit is promising, we ask for the complete program proposal.
              </span>
            </div>
            <div className="row" role="listitem">
              <span className="t">1.5 hr</span>
              <span>
                <b>Visa setup</b>
                After acceptance, we help you move through the required visa sponsor and documentation steps.
              </span>
            </div>
            <div className="row" role="listitem">
              <span className="t">~1 week</span>
              <span>
                <b>Sponsor review</b>
                The sponsor reviews your materials, then you schedule the consulate appointment for your visa.
              </span>
            </div>
            <div className="row" role="listitem">
              <span className="t">~1–2 weeks</span>
              <span>
                <b>Arrive in SF</b>
                Once everything is approved, you come to San Francisco and begin your fellowship at Mox.
              </span>
            </div>
          </div>
        </section>
        <section className="mp-sec" aria-labelledby="req-title">
          <span className="floor">
            <b>4</b>
            Practical basics
          </span>
          <h2 id="req-title" className="g-h">A few things to know up front.</h2>
          <p className="sub">
            The fellowship works best for people with specialized knowledge, a clear program of work, and enough flexibility to spend real time with the Mox community.
          </p>
          <div className="tbl-wrap g-req">
            <table className="cmp">
              <caption className="vh">Requirements</caption>
              <tbody>
                <tr>
                  <th scope="row">Expertise</th>
                  <td>Specialized knowledge or skill relevant to Mox.</td>
                </tr>
                <tr>
                  <th scope="row">Presence</th>
                  <td>Collaborate in person at Mox three or more days most weeks.</td>
                </tr>
                <tr>
                  <th scope="row">Progress</th>
                  <td>Attend twice-monthly supervisor check-ins.</td>
                </tr>
                <tr>
                  <th scope="row">Costs</th>
                  <td>
                    Plan for your US living costs, sponsor fees, and{" "}
                    <a href="/membership">Mox Resident membership</a>
                    .
                  </td>
                </tr>
                <tr>
                  <th scope="row">Documents</th>
                  <td>Prepare the financial, education, and activity-plan materials the process requires.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="mp-sec" aria-labelledby="timing-title">
          <span className="floor">
            <b>5</b>
            Timing
          </span>
          <h2 id="timing-title" className="g-h">Applications are rolling.</h2>
          <div className="g-timing">
            <div className="g-ticket">
              <span>Rolling</span>
              <strong>No deadline</strong>
              <small>Qualified candidates can sometimes move quickly.</small>
            </div>
            <div className="g-timing-copy">
              <p>
                We accept applications on a rolling basis. For qualified candidates with documents ready, processing can sometimes take around one to two weeks, depending on country, situation, and sponsor review.
              </p>
              <p>
                Helpful things to gather early: bank documentation, translated diploma or transcripts, and a clear weekly activity plan for your time at Mox.
              </p>
            </div>
          </div>
        </section>
        <section className="mp-sec" aria-labelledby="week-title">
          <span className="floor">
            <b>6</b>
            Life at Mox
          </span>
          <h2 id="week-title" className="g-h">A regular week can include a lot.</h2>
          <ul className="perks">
            <li>
              <b>Morning</b>
              <span>Settle in at your desk, write, code, read, or prepare for a collaborator meeting.</span>
            </li>
            <li>
              <b>Lunch</b>
              <span>Meet researchers, founders, and organizers working across AI safety and frontier technology.</span>
            </li>
            <li>
              <b>Afternoon</b>
              <span>Use meeting rooms, call booths, office hours, and the ordinary helpfulness of people nearby.</span>
            </li>
            <li>
              <b>Evening</b>
              <span>Join member dinners, talks, reading groups, hackathons, demo days, or a quiet walk through SF.</span>
            </li>
          </ul>
        </section>
        <section className="mp-sec" id="apply" aria-labelledby="apply-title">
          <span className="floor">
            <b>7</b>
            Pilot program
          </span>
          <h2 id="apply-title" className="g-h">Tell us what you want to work on.</h2>
          <p className="sub">
            Start with a short note. If there is a good fit, we will invite you to a conversation before asking for the full application.
          </p>
          <form className="g-form" id="gef-form" aria-label="Global Expert Fellowship interest form">
            <div className="two">
              <label>
                <span>Name</span>
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
            </div>
            <div className="two">
              <label>
                <span>Current country</span>
                <input name="country" autoComplete="country-name" required />
              </label>
              <label>
                <span>Primary focus area</span>
                <input name="focus" placeholder="AI safety, biotech, fieldbuilding..." required />
              </label>
            </div>
            <label>
              <span>Background</span>
              <textarea name="background" rows={4} placeholder="Education, work, side projects, achievements, and anything else that helps us understand your fit." required />
            </label>
            <label>
              <span>Work you are proud of</span>
              <textarea name="proud" rows={3} placeholder="A project, paper, prototype, company, community, or other thing you made." required />
            </label>
            <label>
              <span>What would you work on in SF?</span>
              <textarea name="intentions" rows={4} placeholder="Tell us the research, startup, or project you would want to move forward during the fellowship." required />
            </label>
            <div className="ff">
              <p>Five minutes is enough. If there is a fit, the next step is a short conversation.</p>
              <button className="btn solid" type="submit">Submit interest</button>
            </div>
            <p className="g-msg" role="status" aria-live="polite"></p>
          </form>
          <p className="sub" style={{marginTop: "22px"}}>
            Questions? Contact{" "}
            <a href="mailto:jen@moxsf.com">jen@moxsf.com</a>
          </p>
        </section>
      </main>
      <footer>
        <a href="/">Mox</a>
        {" "}· Global Expert Fellowship ·{" "}
        <a href="https://j1visa.state.gov/early-career-stem-research-initiative/">State Department STEM initiative</a>
      </footer>
    </G2Shell>
  )
}
