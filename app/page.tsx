import G2Shell from './components/g2/G2Shell'
import ThemeButton from './components/g2/ThemeButton'
import { EventRows, MemberCards, MemberCount, OfficeBoard, StaffCards } from './components/g2/data'

/** The homepage (G2 design). Events, staff, members and offices come live from Airtable. */
export default async function Page() {
  const themeButton = <ThemeButton />
  const events = <EventRows />
  const memberCount = <MemberCount />
  const staff = <StaffCards />
  const members = <MemberCards />
  const offices = <OfficeBoard />
  return (
    <G2Shell page="home" features={['hero', 'elevator', 'ledBoard']}>
      <div className="col top">
        <a className="l" href="#offices">Offices</a>
        <a className="l" href="#space">The Space</a>
        <a className="l" href="#humans">Mox Humans</a>
        {themeButton}
        <a className="btn solid" href="/portal/login" style={{padding: "8px 14px"}}>Login</a>
      </div>
      <div className="stage">
        <div className="bg">
          <div className="lines" aria-hidden="true"></div>
          <div className="dg dg-d">
            <svg viewBox="0 0 690 600" preserveAspectRatio="none" aria-hidden="true">
              <path className="halo" pathLength="1" d="M-63.0,54.0 L98.9,54.0 C122.9,54.0 118.9,78.0 140.9,78.0" style={{transitionDelay: "0.00s"}}></path>
              <path pathLength="1" d="M-63.0,54.0 L98.9,54.0 C122.9,54.0 118.9,78.0 140.9,78.0" style={{transitionDelay: "0.00s"}}></path>
              <path className="halo" pathLength="1" d="M-180.3,132.0 L140.3,132.0 C164.3,132.0 160.3,144.0 182.3,144.0" style={{transitionDelay: "0.09s"}}></path>
              <path pathLength="1" d="M-180.3,132.0 L140.3,132.0 C164.3,132.0 160.3,144.0 182.3,144.0" style={{transitionDelay: "0.09s"}}></path>
              <path className="halo" pathLength="1" d="M-42.3,210.0 L174.8,210.0 C198.8,210.0 194.8,204.0 216.8,204.0" style={{transitionDelay: "0.18s"}}></path>
              <path pathLength="1" d="M-42.3,210.0 L174.8,210.0 C198.8,210.0 194.8,204.0 216.8,204.0" style={{transitionDelay: "0.18s"}}></path>
              <path className="halo" pathLength="1" d="M-145.8,282.0 L216.2,282.0 C240.2,282.0 236.2,264.0 258.2,264.0" style={{transitionDelay: "0.27s"}}></path>
              <path pathLength="1" d="M-145.8,282.0 L216.2,282.0 C240.2,282.0 236.2,264.0 258.2,264.0" style={{transitionDelay: "0.27s"}}></path>
              <path className="halo" pathLength="1" d="M-28.5,354.0 L257.6,354.0 C281.6,354.0 277.6,318.0 299.6,318.0" style={{transitionDelay: "0.36s"}}></path>
              <path pathLength="1" d="M-28.5,354.0 L257.6,354.0 C281.6,354.0 277.6,318.0 299.6,318.0" style={{transitionDelay: "0.36s"}}></path>
              <path className="halo" pathLength="1" d="M746.1,114.0 L473.8,114.0 C449.8,114.0 453.8,156.0 431.8,156.0" style={{transitionDelay: "0.45s"}}></path>
              <path pathLength="1" d="M746.1,114.0 L473.8,114.0 C449.8,114.0 453.8,156.0 431.8,156.0" style={{transitionDelay: "0.45s"}}></path>
              <path className="halo" pathLength="1" d="M849.6,228.0 L529.0,228.0 C505.0,228.0 509.0,240.0 487.0,240.0" style={{transitionDelay: "0.54s"}}></path>
              <path pathLength="1" d="M849.6,228.0 L529.0,228.0 C505.0,228.0 509.0,240.0 487.0,240.0" style={{transitionDelay: "0.54s"}}></path>
              <path className="halo" pathLength="1" d="M725.4,312.0 L487.6,312.0 C463.6,312.0 467.6,300.0 445.6,300.0" style={{transitionDelay: "0.63s"}}></path>
              <path pathLength="1" d="M725.4,312.0 L487.6,312.0 C463.6,312.0 467.6,300.0 445.6,300.0" style={{transitionDelay: "0.63s"}}></path>
              <path className="halo" pathLength="1" d="M815.1,378.0 L529.0,378.0 C505.0,378.0 509.0,354.0 487.0,354.0" style={{transitionDelay: "0.72s"}}></path>
              <path pathLength="1" d="M815.1,378.0 L529.0,378.0 C505.0,378.0 509.0,354.0 487.0,354.0" style={{transitionDelay: "0.72s"}}></path>
              <path className="halo" pathLength="1" d="M739.2,456.0 L494.5,456.0 C470.5,456.0 474.5,420.0 452.5,420.0" style={{transitionDelay: "0.81s"}}></path>
              <path pathLength="1" d="M739.2,456.0 L494.5,456.0 C470.5,456.0 474.5,420.0 452.5,420.0" style={{transitionDelay: "0.81s"}}></path>
              <circle cx="144.9" cy="78.0" r="3.2" style={{transitionDelay: "0.75s"}}></circle>
              <circle cx="186.3" cy="144.0" r="3.2" style={{transitionDelay: "0.84s"}}></circle>
              <circle cx="220.8" cy="204.0" r="3.2" style={{transitionDelay: "0.93s"}}></circle>
              <circle cx="262.2" cy="264.0" r="3.2" style={{transitionDelay: "1.02s"}}></circle>
              <circle cx="303.6" cy="318.0" r="3.2" style={{transitionDelay: "1.11s"}}></circle>
              <circle cx="427.8" cy="156.0" r="3.2" style={{transitionDelay: "1.20s"}}></circle>
              <circle cx="483.0" cy="240.0" r="3.2" style={{transitionDelay: "1.29s"}}></circle>
              <circle cx="441.6" cy="300.0" r="3.2" style={{transitionDelay: "1.38s"}}></circle>
              <circle cx="483.0" cy="354.0" r="3.2" style={{transitionDelay: "1.47s"}}></circle>
              <circle cx="448.5" cy="420.0" r="3.2" style={{transitionDelay: "1.56s"}}></circle>
            </svg>
            <span className="dcap" style={{"--x": "-16%", top: "0%"} as React.CSSProperties}>Who we gather</span>
            <span className="dl l" style={{"--x": "-10%", top: "9.0%", transitionDelay: "0.40s"} as React.CSSProperties}>Startup founders</span>
            <span className="dl l" style={{"--x": "-27%", top: "22.0%", transitionDelay: "0.49s"} as React.CSSProperties}>Alignment researchers</span>
            <span className="dl l" style={{"--x": "-7%", top: "35.0%", transitionDelay: "0.58s"} as React.CSSProperties}>Effective altruists</span>
            <span className="dl l" style={{"--x": "-22%", top: "47.0%", transitionDelay: "0.67s"} as React.CSSProperties}>Writers</span>
            <span className="dl l" style={{"--x": "-5%", top: "59.0%", transitionDelay: "0.76s"} as React.CSSProperties}>Filmmakers</span>
            <span className="dl r" style={{"--x": "109%", top: "19.0%", transitionDelay: "0.85s"} as React.CSSProperties}>Community builders</span>
            <span className="dl r" style={{"--x": "124%", top: "38.0%", transitionDelay: "0.94s"} as React.CSSProperties}>Designers</span>
            <span className="dl r" style={{"--x": "106%", top: "52.0%", transitionDelay: "1.03s"} as React.CSSProperties}>Hackers</span>
            <span className="dl r" style={{"--x": "119%", top: "63.0%", transitionDelay: "1.12s"} as React.CSSProperties}>Musicians</span>
            <span className="dl r" style={{"--x": "108%", top: "76.0%", transitionDelay: "1.21s"} as React.CSSProperties}>Gamers</span>
          </div>
          <div className="dg dg-m">
            <svg viewBox="0 0 690 600" preserveAspectRatio="none" aria-hidden="true">
              <path className="halo" pathLength="1" d="M-7.8,-24.0 L98.9,-24.0 C122.9,-24.0 118.9,78.0 140.9,78.0" style={{transitionDelay: "0.00s"}}></path>
              <path pathLength="1" d="M-7.8,-24.0 L98.9,-24.0 C122.9,-24.0 118.9,78.0 140.9,78.0" style={{transitionDelay: "0.00s"}}></path>
              <path className="halo" pathLength="1" d="M-28.5,120.0 L140.3,120.0 C164.3,120.0 160.3,144.0 182.3,144.0" style={{transitionDelay: "0.09s"}}></path>
              <path pathLength="1" d="M-28.5,120.0 L140.3,120.0 C164.3,120.0 160.3,144.0 182.3,144.0" style={{transitionDelay: "0.09s"}}></path>
              <path className="halo" pathLength="1" d="M-0.9,264.0 L174.8,264.0 C198.8,264.0 194.8,204.0 216.8,204.0" style={{transitionDelay: "0.18s"}}></path>
              <path pathLength="1" d="M-0.9,264.0 L174.8,264.0 C198.8,264.0 194.8,204.0 216.8,204.0" style={{transitionDelay: "0.18s"}}></path>
              <path className="halo" pathLength="1" d="M-35.4,408.0 L216.2,408.0 C240.2,408.0 236.2,264.0 258.2,264.0" style={{transitionDelay: "0.27s"}}></path>
              <path pathLength="1" d="M-35.4,408.0 L216.2,408.0 C240.2,408.0 236.2,264.0 258.2,264.0" style={{transitionDelay: "0.27s"}}></path>
              <path className="halo" pathLength="1" d="M-7.8,552.0 L257.6,552.0 C281.6,552.0 277.6,318.0 299.6,318.0" style={{transitionDelay: "0.36s"}}></path>
              <path pathLength="1" d="M-7.8,552.0 L257.6,552.0 C281.6,552.0 277.6,318.0 299.6,318.0" style={{transitionDelay: "0.36s"}}></path>
              <path className="halo" pathLength="1" d="M697.8,-24.0 L473.8,-24.0 C449.8,-24.0 453.8,156.0 431.8,156.0" style={{transitionDelay: "0.45s"}}></path>
              <path pathLength="1" d="M697.8,-24.0 L473.8,-24.0 C449.8,-24.0 453.8,156.0 431.8,156.0" style={{transitionDelay: "0.45s"}}></path>
              <path className="halo" pathLength="1" d="M725.4,120.0 L529.0,120.0 C505.0,120.0 509.0,240.0 487.0,240.0" style={{transitionDelay: "0.54s"}}></path>
              <path pathLength="1" d="M725.4,120.0 L529.0,120.0 C505.0,120.0 509.0,240.0 487.0,240.0" style={{transitionDelay: "0.54s"}}></path>
              <path className="halo" pathLength="1" d="M690.9,264.0 L487.6,264.0 C463.6,264.0 467.6,300.0 445.6,300.0" style={{transitionDelay: "0.63s"}}></path>
              <path pathLength="1" d="M690.9,264.0 L487.6,264.0 C463.6,264.0 467.6,300.0 445.6,300.0" style={{transitionDelay: "0.63s"}}></path>
              <path className="halo" pathLength="1" d="M718.5,408.0 L529.0,408.0 C505.0,408.0 509.0,354.0 487.0,354.0" style={{transitionDelay: "0.72s"}}></path>
              <path pathLength="1" d="M718.5,408.0 L529.0,408.0 C505.0,408.0 509.0,354.0 487.0,354.0" style={{transitionDelay: "0.72s"}}></path>
              <path className="halo" pathLength="1" d="M697.8,552.0 L494.5,552.0 C470.5,552.0 474.5,420.0 452.5,420.0" style={{transitionDelay: "0.81s"}}></path>
              <path pathLength="1" d="M697.8,552.0 L494.5,552.0 C470.5,552.0 474.5,420.0 452.5,420.0" style={{transitionDelay: "0.81s"}}></path>
              <circle cx="144.9" cy="78.0" r="3.2" style={{transitionDelay: "0.75s"}}></circle>
              <circle cx="186.3" cy="144.0" r="3.2" style={{transitionDelay: "0.84s"}}></circle>
              <circle cx="220.8" cy="204.0" r="3.2" style={{transitionDelay: "0.93s"}}></circle>
              <circle cx="262.2" cy="264.0" r="3.2" style={{transitionDelay: "1.02s"}}></circle>
              <circle cx="303.6" cy="318.0" r="3.2" style={{transitionDelay: "1.11s"}}></circle>
              <circle cx="427.8" cy="156.0" r="3.2" style={{transitionDelay: "1.20s"}}></circle>
              <circle cx="483.0" cy="240.0" r="3.2" style={{transitionDelay: "1.29s"}}></circle>
              <circle cx="441.6" cy="300.0" r="3.2" style={{transitionDelay: "1.38s"}}></circle>
              <circle cx="483.0" cy="354.0" r="3.2" style={{transitionDelay: "1.47s"}}></circle>
              <circle cx="448.5" cy="420.0" r="3.2" style={{transitionDelay: "1.56s"}}></circle>
            </svg>
            <span className="dcap" style={{left: "50%", right: "auto", transform: "translate(-50%,-50%)", top: "-14%"}}>Who we gather</span>
            <span className="dl l" style={{"--x": "-2%", top: "-4.0%", transitionDelay: "0.40s"} as React.CSSProperties}>Startup founders</span>
            <span className="dl l" style={{"--x": "-5%", top: "20.0%", transitionDelay: "0.49s"} as React.CSSProperties}>Alignment researchers</span>
            <span className="dl l" style={{"--x": "-1%", top: "44.0%", transitionDelay: "0.58s"} as React.CSSProperties}>Effective altruists</span>
            <span className="dl l" style={{"--x": "-6%", top: "68.0%", transitionDelay: "0.67s"} as React.CSSProperties}>Writers</span>
            <span className="dl l" style={{"--x": "-2%", top: "92.0%", transitionDelay: "0.76s"} as React.CSSProperties}>Filmmakers</span>
            <span className="dl r" style={{"--x": "102%", top: "-4.0%", transitionDelay: "0.85s"} as React.CSSProperties}>Community builders</span>
            <span className="dl r" style={{"--x": "106%", top: "20.0%", transitionDelay: "0.94s"} as React.CSSProperties}>Designers</span>
            <span className="dl r" style={{"--x": "101%", top: "44.0%", transitionDelay: "1.03s"} as React.CSSProperties}>Hackers</span>
            <span className="dl r" style={{"--x": "105%", top: "68.0%", transitionDelay: "1.12s"} as React.CSSProperties}>Musicians</span>
            <span className="dl r" style={{"--x": "102%", top: "92.0%", transitionDelay: "1.21s"} as React.CSSProperties}>Gamers</span>
          </div>
          <span className="win" style={{left: "57.2%", top: "38.6%", width: "5.9%", height: "6%"}}></span>
          {" "}
          <span className="win" style={{left: "66%", top: "48.2%", width: "5.9%", height: "6%", animationDelay: "-6s"}}></span>
          {" "}
          <span className="win" style={{left: "57.2%", top: "58.2%", width: "5.9%", height: "6%", animationDelay: "-11s"}}></span>
        </div>
        <header className="hero">
          <div className="col in">
            <a className="lockup" href="/" aria-label="Mox">
              <span className="logo" aria-hidden="true"></span>
            </a>
            <p className="tag">
              A research-focused incubator &amp; community space for{" "}
              <em>doers of good</em>
              {" "}and{" "}
              <em>masters of craft</em>
              .
            </p>
            <a className="addr" href="https://maps.google.com/?q=Mox+1680+Mission+St+San+Francisco">1680 Mission Street, San Francisco</a>
          </div>
        </header>
        <div className="col after" id="enter">
          <div className="three">
            <article className="eb rv" aria-label="Upcoming events">
              <div className="scr" role="table" aria-label="Upcoming events">
                <div className="top2">
                  <span>Upcoming events</span>
                  <a href="/events">All events →</a>
                </div>
                <div className="hd" role="row">
                  <span>DAY</span>
                  <span>TIME</span>
                  <span>EVENT</span>
                </div>
                <div className="rows">
                  {events}
                  <canvas className="led" aria-hidden="true" />
                </div>
              </div>
            </article>
            <article className="card ch dbl rv">
              <span className="ch-in" aria-hidden="true"></span>
              <div className="ph">
                <img src="/g2/site-003.jpg" alt="A meeting room with a city view" style={{animationDelay: "-16s"}} />
              </div>
              <div className="b">
                <h3>Space for meaningful work</h3>
                <div className="ways body">
                  <a className="btn solid" href="/membership">Apply for membership</a>
                  <a className="btn solid" href="/gef">Apply for GEF J-1 visa</a>
                  <a className="btn solid" href="/offices">Rent an office</a>
                  <a className="btn solid" href="/events-hosting">Host an event or program</a>
                </div>
                <div className="foot">
                  <a href="/day-pass">Buy a day pass</a>
                  {" "}·{" "}
                  <a href="/portal/login">Member portal →</a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
      <main className="col">
        <section id="offices" data-floor="1" data-name="Offices">
          <span className="rv floor">
            <b>1</b>
            Offices
          </span>
          <div className="rv board" role="table" aria-label="Offices">
            {offices}
          </div>
        </section>
        <section id="space" data-floor="2" data-name="The Space">
          <span className="rv floor">
            <b>2</b>
            The Space
          </span>
          <div className="rv photos">
            <figure>
              <img src="/g2/site-024.jpg" alt="A crowded open floor during an event" />
            </figure>
            <figure>
              <img src="/g2/site-002.jpg" alt="The lounge with grey sofas" />
            </figure>
            <figure>
              <img src="/g2/site-026.jpg" alt="A reading group around a table on a colorful rug" />
            </figure>
            <figure>
              <img src="/g2/site-007.jpg" alt="Wooden tables by sunny windows" />
            </figure>
            <figure>
              <img src="/g2/site-021.jpg" alt="Members making letters with their bodies in front of the green wall" />
            </figure>
            <figure>
              <img src="/g2/site-018.jpg" alt="Two members and a baby laughing" />
            </figure>
            <figure>
              <img src="/g2/site-025.jpg" alt="A member and a kid playing a game on the floor" />
            </figure>
            <figure>
              <img src="/g2/site-009.jpg" alt="White chairs set up for a talk" />
            </figure>
            <figure>
              <img src="/g2/site-016.jpg" alt="A member working in front of a projected screen" />
            </figure>
          </div>
        </section>
        <section id="humans" data-floor="3" data-name="Mox Humans">
          <span className="rv floor">
            <b>3</b>
            Mox Humans
          </span>
          <div className="rv counts">
            <div>
              <b>
                {memberCount}
              </b>
              <span>MEMBERS</span>
            </div>
          </div>
          <div className="grp rv">
            <span>Staff</span>
          </div>
          <div className="rv staff">
            {staff}
          </div>
          <div className="grp rv">
            <span>Members</span>
            <a href="/people" style={{color: "var(--rust)", textDecoration: "none"}}>See people →</a>
          </div>
          <div className="rv mem">
            {members}
          </div>
        </section>
        <section id="partners" data-floor="4" data-name="Partner Orgs">
          <span className="rv floor">
            <b>4</b>
            Partner Orgs
          </span>
          <p className="rv sub guest">
            Learn more about our{" "}
            <a href="/guest-program">guest program</a>
          </p>
          <div className="rv logos">
            <a className="lg tile" href="https://manifund.org/acx-grants">
              <img src="/g2/logo/acx.png" alt="ACX Grants" />
              <span>ACX Grants</span>
            </a>
            <a className="lg white" href="https://intelligence.org/">
              <img src="/g2/logo/miri.png" alt="MIRI" />
            </a>
            <a className="lg white" href="https://far.ai/">
              <img src="/g2/logo/far.png" alt="FAR.AI" />
            </a>
            <a className="lg tile" href="https://elicit.com/">
              <img src="/g2/logo/elicit.png" alt="Elicit" />
              <span>Elicit</span>
            </a>
            <a className="lg tile" href="https://aiimpacts.org/">
              <img src="/g2/logo/aiimpacts.png" alt="Impacts" />
              <span>Impacts</span>
            </a>
            <a className="lg tile" href="https://rootsofprogress.org/">
              <img src="/g2/logo/rop.png" alt="Roots of Progress" />
              <span>Roots of Progress</span>
            </a>
            <a className="lg tile" href="https://epoch.ai/">
              <img src="/g2/logo/epoch.png" alt="Epoch" />
              <span>Epoch</span>
            </a>
            <a className="lg white bluedot" href="https://bluedot.org/">
              <img src="/g2/logo/bluedot.png" alt="BlueDot Impact" />
            </a>
            <a className="lg plain" href="https://www.lightconeinfrastructure.com/">
              <img src="/g2/logo/lightcone.png" alt="Lightcone" />
              <span>Lightcone</span>
            </a>
            <a className="lg tile" href="https://seldonlab.com/">
              <img src="/g2/logo/seldon.png" alt="Seldon" />
              <span>Seldon</span>
            </a>
            <a className="lg plain" href="https://governance.ai/">
              <img src="/g2/logo/govai.png" alt="GovAI" />
              <span>GovAI</span>
            </a>
            <a className="lg plain" href="https://www.alignment.org/">
              <img src="/g2/logo/arc.png" alt="ARC" />
              <span>ARC</span>
            </a>
            <a className="lg plain" href="https://redwoodresearch.org/">
              <img src="/g2/logo/redwood.png" alt="Redwood" />
              <span>Redwood</span>
            </a>
            <a className="lg plain" href="https://palisaderesearch.org/">
              <img src="/g2/logo/palisade.png" alt="Palisade" />
              <span>Palisade</span>
            </a>
            <a className="lg plain" href="https://timaeus.co/">
              <img src="/g2/logo/timaeus.png" alt="Timaeus" />
              <span>Timaeus</span>
            </a>
            <a className="lg plain sentient" href="https://www.sentientfutures.ai/">
              <img src="/g2/logo/sentient.png" alt="Sentient Futures" />
            </a>
          </div>
        </section>
        <section className="close" style={{paddingBlock: "70px 40px"}}>
          <div className="rv ctas">
            <a className="btn solid" href="/membership">Apply for membership</a>
            <a className="btn solid" href="/offices">Inquire about offices</a>
            <a className="btn solid" href="/day-pass">Buy a day pass</a>
          </div>
          <p className="sub" style={{marginTop: "22px"}}>
            Questions? Contact{" "}
            <a href="mailto:jen@moxsf.com">jen@moxsf.com</a>
          </p>
        </section>
      </main>
      <footer>
        A project of{" "}
        <a href="https://manifund.org/">Manifund</a>
        {" "}·{" "}
        <a href="/donate">Donate</a>
      </footer>
      <nav className="elevator" aria-label="Sections">
        <button className="arr" id="aup" type="button" aria-label="Up one floor">
          <svg viewBox="0 0 10 8" aria-hidden="true">
            <path d="M5 0 10 8H0z"></path>
          </svg>
        </button>
        <a href="#partners" data-f="4">4</a>
        <a href="#humans" data-f="3">3</a>
        <a href="#space" data-f="2">2</a>
        <a href="#offices" data-f="1">1</a>
        <button className="arr" id="adn" type="button" aria-label="Down one floor">
          <svg viewBox="0 0 10 8" aria-hidden="true">
            <path d="M5 8 0 0h10z"></path>
          </svg>
        </button>
        <span className="lbl" id="flbl">Lobby</span>
      </nav>
    </G2Shell>
  )
}
