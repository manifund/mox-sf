import G2Shell from '../components/g2/G2Shell'
import ThemeButton from '../components/g2/ThemeButton'
import { getPlaza, PlazaGrid, PlazaHero } from '../components/g2/data'

/** Host an event at Mox. Plaza (Floor 1) photos and description come from Airtable. */
export default async function Page() {
  const themeButton = <ThemeButton />
  const plaza = await getPlaza()
  const photos = plaza?.photos ?? []
  const plazaHero = photos.length ? (
    <PlazaHero photos={photos} />
  ) : (
    <img src="/images/plaza-share.jpg" alt="An event in the Plaza at Mox" />
  )
  const plazaGrid = photos.length ? (
    <PlazaGrid photos={photos} />
  ) : (
    <a href="/plaza">
      <img src="/images/plaza-share.jpg" alt="An event in the Plaza at Mox" />
    </a>
  )
  const plazaDesc =
    plaza?.desc ??
    'The ground floor features our main reception, event spaces, lounge areas, and kitchen. A hub for community gatherings and public events.'
  return (
    <G2Shell page="eh" features={['eventPicker']}>
      <div className="col top">
        <a className="l" href="#types">Event types</a>
        <a className="l" href="#spaces">Spaces</a>
        <a className="l" href="#contact">Contact</a>
        {themeButton}
        <a className="btn solid" href="/portal/login" style={{padding: "8px 14px"}}>Login</a>
      </div>
      <main className="col mp">
        <a className="mp-home" href="/" aria-label="Mox home">
          <span className="logo" aria-hidden="true"></span>
        </a>
        <header className="mp-hero">
          <span className="floor">Host an event or program</span>
          <h1>Host Your Event at Mox</h1>
          <p className="lead" style={{textAlign: "center"}}>
            An event space in San Francisco’s Mission District, designed for meaningful gatherings. From intimate workshops to major conferences, we provide the venue and support you need to create something exceptional.
          </p>
          <div className="mp-ctas">
            <a className="btn solid" href="mailto:robin@moxsf.com?subject=Event%20Inquiry">Inquire about hosting</a>
            <a className="btn line" href="/portal">Member? Run a small free event →</a>
          </div>
          <figure className="g-hero" id="plaza-hero">
            {plazaHero}
          </figure>
        </header>
        <section className="mp-sec" id="plaza" aria-labelledby="h-plaza">
          <span className="floor">
            <b>1</b>
            The Plaza · Floor 1
          </span>
          <h2 id="h-plaza" className="g-h">Where your event happens</h2>
          <p className="sub" id="plaza-desc">
            {plazaDesc}
          </p>
          <div className="plaza-grid" id="plaza-grid">
            {plazaGrid}
          </div>
          <p className="note">
            <a href="/floorplans#floor-1">See the Floor 1 floorplan →</a>
          </p>
        </section>
        <section className="mp-sec" id="types" aria-labelledby="h-types">
          <span className="floor">
            <b>2</b>
            Event types
          </span>
          <h2 id="h-types" className="vh">Event types</h2>
          <p className="sub">Pick a type to see what fits it best.</p>
          <div className="tiers et" role="tablist" aria-label="Event types">
            <button className="tier et-b" role="tab" aria-selected="false" data-t="small">
              <span className="kind">10–40 people</span>
              <h3>Small events</h3>
              <p>Intimate gatherings, workshops, and community meetups for meaningful connections.</p>
            </button>
            <button className="tier et-b" role="tab" aria-selected="false" data-t="large">
              <span className="kind">50–150 people</span>
              <h3>Large events</h3>
              <p>Major conferences, talks, and celebrations that bring the community together.</p>
            </button>
            <button className="tier et-b" role="tab" aria-selected="false" data-t="hackathon">
              <span className="kind">30–100 people</span>
              <h3>Hackathons</h3>
              <p>Multi-day sprints with dedicated workspace and round-the-clock support.</p>
            </button>
          </div>
          <p className="et-clear" hidden>
            <button type="button" className="linkish">Show all event types</button>
          </p>
        </section>
        <section className="mp-sec" aria-labelledby="h-past">
          <span className="floor">
            <b>3</b>
            Past events
          </span>
          <h2 id="h-past" className="g-h">Events we’ve been proud to host</h2>
          <div className="past">
            <article data-t="hackathon">
              <div>
                <h3>METR AI Safety Hackathon</h3>
                <p className="meta">METR · 75 attendees</p>
                <p>A weekend-long hackathon focused on AI safety research and tooling, featured in Wired magazine.</p>
              </div>
            </article>
            <article data-t="large">
              <div>
                <h3>Manifund Demo Day</h3>
                <p className="meta">Manifund · 120 attendees</p>
                <p>Pitch presentations from our latest cohort of impact-driven startups and research projects.</p>
              </div>
            </article>
            <article data-t="small">
              <div>
                <h3>AI Alignment Research Workshop</h3>
                <p className="meta">Independent researchers · 25 attendees</p>
                <p>Deep-dive working session on technical AI alignment approaches.</p>
              </div>
            </article>
            <article data-t="large">
              <div>
                <h3>EA Global SF Afterparty</h3>
                <p className="meta">Centre for Effective Altruism · 150 attendees</p>
                <p>Post-conference celebration bringing together the global EA community.</p>
              </div>
            </article>
            <article data-t="hackathon">
              <div>
                <h3>Startup Sprint Weekend</h3>
                <p className="meta">Various founders · 40 attendees</p>
                <p>48-hour intensive build session for early-stage startup teams.</p>
              </div>
            </article>
            <article data-t="small">
              <div>
                <h3>Prediction Markets Salon</h3>
                <p className="meta">Manifold Markets · 30 attendees</p>
                <p>Discussion and debate on the future of forecasting and decision-making.</p>
              </div>
            </article>
          </div>
        </section>
        <section className="mp-sec" aria-labelledby="h-amen">
          <span className="floor">
            <b>4</b>
            Amenities &amp; services
          </span>
          <h2 id="h-amen" className="g-h">Facilities built for your event</h2>
          <ul className="chk two-col am" data-t="all">
            <li>Professional AV equipment</li>
            <li>High-speed internet</li>
            <li>Flexible seating arrangements</li>
            <li>Kitchen and catering support</li>
            <li>Whiteboards and collaboration tools</li>
            <li>Comfortable, well-designed space</li>
          </ul>
          <ul className="chk two-col am" data-t="small" hidden>
            <li>Flexible seating for 10–40 guests</li>
            <li>Multiple breakout rooms for small group discussions</li>
            <li>Whiteboard walls and collaboration tools</li>
            <li>Coffee, tea, and light refreshments</li>
            <li>AV equipment and wireless presentation</li>
            <li>Fast, reliable WiFi throughout</li>
            <li>Phone booths for private calls</li>
            <li>Natural light and a comfortable atmosphere</li>
          </ul>
          <ul className="chk two-col am" data-t="large" hidden>
            <li>Main event space for 50–150 people</li>
            <li>Theater-style or networking layouts</li>
            <li>Sound system and microphones</li>
            <li>Large projection screen and presentation tech</li>
            <li>Registration and welcome area</li>
            <li>WiFi supporting 100+ devices</li>
            <li>Catering kitchen and serving areas</li>
            <li>Multiple restrooms and accessibility features</li>
            <li>Optional breakout rooms for parallel sessions</li>
          </ul>
          <ul className="chk two-col am" data-t="hackathon" hidden>
            <li>24/7 access throughout your event</li>
            <li>Dedicated workspace with desks and monitors</li>
            <li>High-speed internet (1Gbps+)</li>
            <li>Collaboration areas and quiet zones</li>
            <li>Full kitchen access for extended hours</li>
            <li>Coffee, snacks, and refreshments</li>
            <li>Whiteboards, monitors, and presentation areas</li>
            <li>Comfortable seating for long sessions</li>
            <li>Phone booths and private meeting rooms</li>
            <li>On-call tech support</li>
            <li>Secure overnight storage</li>
          </ul>
          <div className="tiers two-up">
            <article className="tier">
              <span className="kind">Event support</span>
              <ul className="chk">
                <li>Setup and breakdown assistance</li>
                <li>On-site staff during your event</li>
                <li>Tech support and AV troubleshooting</li>
                <li>Event planning consultation</li>
              </ul>
            </article>
            <article className="tier">
              <span className="kind">Catering &amp; hospitality</span>
              <ul className="chk">
                <li>Catering coordination with local vendors</li>
                <li>Coffee and beverage service</li>
                <li>Kitchen access for self-catering</li>
                <li>Special dietary accommodations</li>
              </ul>
            </article>
          </div>
        </section>
        <section className="mp-sec" id="spaces" aria-labelledby="h-spaces">
          <span className="floor">
            <b>5</b>
            Available spaces
          </span>
          <h2 id="h-spaces" className="g-h">40,000 sq ft on Mission Street</h2>
          <div className="board spaces" role="table" aria-label="Event spaces">
            <h4>1680 · EVENT SPACES</h4>
            <div className="row hd" role="row">
              <span role="columnheader">Space</span>
              <span role="columnheader">Floor</span>
              <span role="columnheader">Capacity</span>
            </div>
            <div className="row" role="row" data-t="small large hackathon">
              <span role="cell">The Plaza</span>
              <span role="cell">1st</span>
              <span role="cell">300–400</span>
            </div>
            <div className="row" role="row" data-t="small large hackathon">
              <span role="cell">Lounge</span>
              <span role="cell">4th</span>
              <span role="cell">150–200</span>
            </div>
            <div className="row" role="row" data-t="large hackathon">
              <span role="cell">Auditorium</span>
              <span role="cell">4th</span>
              <span role="cell">100–120</span>
            </div>
            <div className="row" role="row" data-t="large hackathon">
              <span role="cell">Dining Hall</span>
              <span role="cell">3rd</span>
              <span role="cell">40–60</span>
            </div>
            <div className="row" role="row" data-t="hackathon">
              <span role="cell">Coworking Space</span>
              <span role="cell">Multiple</span>
              <span role="cell">30–50</span>
            </div>
            <div className="row" role="row" data-t="small large hackathon">
              <span role="cell">Library</span>
              <span role="cell">4th</span>
              <span role="cell">10–15</span>
            </div>
            <div className="row" role="row" data-t="small large hackathon">
              <span role="cell">Breakout Rooms (4×)</span>
              <span role="cell">3rd &amp; 4th</span>
              <span role="cell">4–8 each</span>
            </div>
          </div>
          <div className="spc">
            <article data-t="small large hackathon">
              <h3>The Plaza</h3>
              <p className="meta">300–400 people · 1st floor</p>
              <p>
                Our ground floor and largest space, with the main reception, event spaces, lounge areas, and kitchen. A hub for community gatherings and public events.
              </p>
              <ul className="chk">
                <li>Room for 300–400 guests</li>
                <li>Reception and welcome area</li>
                <li>Lounge areas and kitchen on the same floor</li>
                <li>
                  <a href="#plaza">See photos of the Plaza</a>
                </li>
              </ul>
            </article>
            <article data-t="small large hackathon">
              <h3>Lounge</h3>
              <p className="meta">150–200 people · 4th floor</p>
              <p>
                A large, versatile space. With an open floor plan, it can hold everything from large conferences to networking events to hackathons.
              </p>
              <ul className="chk">
                <li>Open floor plan with flexible configurations</li>
                <li>Large capacity for standing or seated events</li>
                <li>Power outlets throughout</li>
                <li>Can be combined with adjacent spaces</li>
              </ul>
            </article>
            <article data-t="large hackathon">
              <h3>Auditorium</h3>
              <p className="meta">100–120 people · 4th floor</p>
              <p>
                A dedicated presentation space with theater-style seating, AV setup, and good acoustics. Built for talks, screenings, and formal presentations.
              </p>
              <ul className="chk">
                <li>Theater-style seating</li>
                <li>Built-in projection and sound system</li>
                <li>Podium and stage area</li>
                <li>Recording-ready setup</li>
              </ul>
            </article>
            <article data-t="large hackathon">
              <h3>Dining Hall</h3>
              <p className="meta">40–60 people · 3rd floor</p>
              <p>
                A bright space for seated meals, panel discussions, or workshops. The long tables encourage conversation and community.
              </p>
              <ul className="chk">
                <li>Long communal tables</li>
                <li>Large windows with natural light</li>
                <li>Next to the kitchen</li>
                <li>Configurable seating</li>
              </ul>
            </article>
            <article data-t="hackathon">
              <h3>Coworking Space</h3>
              <p className="meta">30–50 people · multiple floors</p>
              <p>Desks with monitors and power at every seat. Ideal for hackathons and long work sessions.</p>
              <ul className="chk">
                <li>Individual desks with monitors</li>
                <li>High-speed internet at every seat</li>
                <li>Ergonomic chairs</li>
                <li>Mix of collaborative and quiet zones</li>
              </ul>
            </article>
            <article data-t="small large hackathon">
              <h3>Library</h3>
              <p className="meta">10–15 people · 4th floor</p>
              <p>An intimate, quiet space for small workshops, breakout sessions, or focused discussions.</p>
              <ul className="chk">
                <li>Comfortable lounge seating</li>
                <li>Natural lighting</li>
                <li>Whiteboard available</li>
              </ul>
            </article>
            <article data-t="small large hackathon">
              <h3>Breakout Rooms (4×)</h3>
              <p className="meta">4–8 people each · 3rd &amp; 4th floors</p>
              <p>Four private meeting rooms, each set up for small group work, video calls, or private discussions.</p>
              <ul className="chk">
                <li>Whiteboards in each room</li>
                <li>Video conferencing capable</li>
                <li>Sound-dampened for privacy</li>
              </ul>
            </article>
          </div>
          <div className="tiers two-up">
            <article className="tier">
              <span className="kind">Location &amp; access</span>
              <p>
                <b>Address:</b>
                {" "}
                <a href="https://maps.google.com/?q=Mox+1680+Mission+St+San+Francisco">1680 Mission Street, San Francisco</a>
              </p>
              <p>
                <b>Transit:</b>
                {" "}near 16th St BART, multiple Muni lines
              </p>
              <p>
                <b>Parking:</b>
                {" "}street parking and nearby garages
              </p>
            </article>
            <article className="tier">
              <span className="kind">Accessibility</span>
              <p>
                Mox is committed to being an inclusive space. We offer wheelchair accessibility, gender-neutral restrooms, and can accommodate various accessibility needs. Let us know how we can best support your event.
              </p>
            </article>
          </div>
        </section>
        <section className="mp-sec mp-join" id="contact" aria-labelledby="h-contact">
          <span className="floor">
            <b>6</b>
            Get in touch
          </span>
          <h2 id="h-contact">Ready to host your event?</h2>
          <p className="sub">
            Let’s discuss how Mox can support your vision. Email{" "}
            <a href="mailto:robin@moxsf.com">robin@moxsf.com</a>
            {" "}with your event date, expected attendance, event type or purpose, and any specific requirements. We typically respond within 24 hours.
          </p>
          <p className="sub">
            Our pricing is designed to be accessible for mission-aligned organizations. Rates vary based on event type, duration, and services needed. We offer special rates for nonprofits, research organizations, and community events. Contact us for a custom quote.
          </p>
          <div className="mp-ctas">
            <a className="btn solid" href="mailto:robin@moxsf.com?subject=Event%20Inquiry&amp;body=Hi!%20I'm%20interested%20in%20hosting%20an%20event%20at%20Mox.%0A%0AEvent%20Date:%20%0AExpected%20Attendance:%20%0AEvent%20Type:%20%0AAdditional%20Details:%20">Send event inquiry</a>
            <a className="btn line" href="/portal">Member? Go to the portal →</a>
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
