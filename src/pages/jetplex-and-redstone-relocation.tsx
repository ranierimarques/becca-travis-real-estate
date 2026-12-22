import Link from 'next/link'
import { useState } from 'react'
import { Image, MetaSEO } from '@/common'

const destinations = [
  {
    name: 'Redstone Arsenal & NASA Marshall',
    detail:
      'Check your approved entrance privately. Compare the drive to that entrance from each home. NASA confirms Marshall is on Redstone Arsenal. Gate schedules and access requirements can change, so check the Army’s current visitor guidance before planning a drive.',
    sources: [
      {
        label: 'Redstone Arsenal gate and access information',
        href: 'https://home.army.mil/redstone/about/Garrison/DES/physical-security/access-control',
      },
      {
        label: 'NASA Marshall visitor information',
        href: 'https://www.nasa.gov/marshall/visit-marshall-space-flight-center/',
      },
    ],
    areas: [
      { label: 'Huntsville', href: '/communities/huntsville' },
      { label: 'South Huntsville', href: '/areas/south-huntsville' },
      { label: 'Hampton Cove', href: '/communities/hampton-cove' },
    ],
  },
  {
    name: 'Jetplex & Huntsville Airport',
    detail:
      'Jetplex Industrial Park is on the airport property and has access to I-565. Ask for your exact work address and shift before comparing homes and driving routes.',
    sources: [
      {
        label: 'Jetplex Industrial Park',
        href: 'https://www.flyhuntsville.com/jetplex-industrial-park/',
      },
    ],
    areas: [
      { label: 'Madison', href: '/areas/madison' },
      { label: 'Athens', href: '/communities/athens' },
      { label: 'Huntsville', href: '/communities/huntsville' },
    ],
  },
  {
    name: 'Cummings Research Park',
    detail:
      'Compare the route to your specific office, not just the park entrance. Ask about parking, schedules and any required campus access before you map the drive.',
    sources: [
      {
        label: 'About Cummings Research Park',
        href: 'https://cummingsresearchpark.com/about/',
      },
    ],
    areas: [
      { label: 'Village of Providence', href: '/areas/village-of-providence' },
      { label: 'Madison', href: '/areas/madison' },
      { label: 'Huntsville', href: '/communities/huntsville' },
    ],
  },
  {
    name: 'Blue Origin in Huntsville',
    detail:
      'Blue Origin says its Huntsville location manufactures and tests engines. Confirm the specific facility and entrance for your role before comparing neighborhoods.',
    sources: [
      {
        label: 'Blue Origin Huntsville careers',
        href: 'https://www.blueorigin.com/careers',
      },
      {
        label: 'Blue Origin engine facilities',
        href: 'https://www.blueorigin.com/engines',
      },
    ],
    areas: [
      { label: 'Madison', href: '/areas/madison' },
      { label: 'Huntsville', href: '/communities/huntsville' },
      { label: 'Athens', href: '/communities/athens' },
    ],
  },
]

const commonQuestions = [
  ['Does a Madison mailing address confirm my school zone?', 'No. Check the parcel jurisdiction and ask the district to verify the exact address for the year you plan to enroll.'],
  ['Can I use the nearest Redstone gate to estimate my commute?', 'Confirm which entrance you may use, the hours for your travel direction and any temporary changes. Compare both trips at your usual travel times.'],
  ['How do I compare the monthly cost of two homes?', 'Start with principal and interest from each loan estimate. Add monthly property tax, insurance, mortgage insurance if applicable and association dues. Exclude amounts already counted elsewhere.']
]
function AddressCheck() {
  return <section className="addressCheck" id="two-homes">
    <h2>How do the two homes compare?</h2>
    <p>Use A and B for the homes on your shortlist. Keep work and access details private. Entries stay on this page and clear when you reload.</p>
    <div className="homes">{['A','B'].map(id=><fieldset key={id}>
      <legend>Home {id}</legend>
      {['Round trip in minutes','Tax district','School zone and year','Monthly association dues','Monthly payment including taxes and insurance'].map(label=>
      <label key={label}>{label}<input autoComplete="off" maxLength={90} /></label>)}
    </fieldset>)}</div>
    <p><Link href="/move-tools#compare">Calculate the commute difference</Link> · <Link href="/mortgage-offer-comparison">Compare loan offers</Link> · <Link href="/consult">Request a two-home review</Link></p>
    <h3>Which route should I test?</h3>
    <table><caption>Redstone trip checks · December 21, 2026</caption>
      <thead><tr><th scope="col">Trip</th><th scope="col">What to check</th></tr></thead>
      <tbody>
        <tr><th scope="row">First visit</th><td>Check with your sponsor. The Army directs visitors to the Visitor Control Center at Gate 9 on Rideout Road. Confirm processing hours separately.</td></tr>
        <tr><th scope="row">Regular commute</th><td>Compare the trip to your authorized entrance at the start and end of the workday. Check both inbound and outbound hours.</td></tr>
        <tr><th scope="row">Night or holiday</th><td>Check the current schedule before driving. A weekday route may be closed when you return.</td></tr>
      </tbody>
    </table>
    <p><a href="https://home.army.mil/redstone/about/visitor-information">Army visitor instructions</a> · <a href="https://home.army.mil/redstone/about/Garrison/DES/physical-security/access-control">Gate hours and access</a></p>
    {commonQuestions.map(([question,answer])=><div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
    <p><a href="https://www.madisoncountyal.gov/departments/tax-assessor/estimate-taxes">Madison County tax estimator</a> · <Link href="/move-tools#schools">School lookup by district</Link></p>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:commonQuestions.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))})}}/>
    <style jsx>{`
      .addressCheck{margin:auto;padding:28px 24px;max-width:1024px;color:#392331;background:#fff;line-height:1.65}
      h2,h3,legend{color:#622142;font-weight:600;line-height:1.25}h2{font-size:clamp(26px,4vw,38px)}h3{margin-top:24px;font-size:22px}
      p{margin:16px 0}.homes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}fieldset{min-width:0;padding:16px;border:1px solid #94637b;border-radius:12px}
      legend{font-size:21px;padding:4px 8px}label{display:block;margin-bottom:12px}input{display:block;width:100%;border:1px solid #846073;border-radius:5px;background:white;color:#32212d;padding:10px;font-size:16px}
      table{border-collapse:collapse;width:100%;text-align:left}caption{text-align:left;margin:12px 0}th,td{border:1px solid #c7aaba;padding:10px;vertical-align:top}th{background:#fff5ef}
      @media(max-width:640px){.homes{grid-template-columns:1fr}}
    `}</style>
  </section>
}

export default function RelocationPage() {
  const [selected, setSelected] = useState(0)
  const destination = destinations[selected]
  const textMessage = `Hi Becca, I am relocating to North Alabama and would like help comparing communities near ${destination.name}.`

  return (
    <main className="relocation">
      <MetaSEO
        canonicalPath="/jetplex-and-redstone-relocation"
        title="Redstone Arsenal and Huntsville Relocation Guide | Becca Travis"
        description="Compare North Alabama communities and plan your move near Redstone Arsenal, NASA Marshall, Jetplex and Cummings Research Park."
        image="/images/areas/downtown-huntsville.webp"
        alt="Downtown Huntsville skyline and park"
      />
      <header className="hero">
        <div className="hero-inner">
          <div>
            <h1>Moving to Huntsville for Redstone Arsenal or Research Park?</h1>
            <p className="intro">
              Relocating for the FBI, DoD, NASA Marshall, Jetplex or Cummings Research Park? Tell me your move date, budget and ideal drive time. I can help you narrow the search without needing your building, badge details or work schedule.
            </p>
            <p>Independent real estate services. For relocation benefits, check with your employer or relocation coordinator before booking movers or signing a lease.</p>
            <div className="actions">
              <Link className="primary" href="/consult">Ask me to compare two addresses</Link>
              <a href="#two-homes">Compare two homes here</a>
              <a href="#explore">Explore your work area</a>
            </div>
          </div>
          <figure className="hero-photo">
            <Image
              src="/images/areas/downtown-huntsville.webp"
              alt="Downtown Huntsville skyline beside a park"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 50vw"
              style={{ objectFit: 'cover' }}
            />
          </figure>
        </div>
      </header>
      <section className="content" style={{lineHeight:1.8}}>
        <h2>Huntsville or Madison for an FBI or DoD move?</h2>
        <p>Start with two addresses, one in each city. For a job at <a href="https://www.fbi.gov/about/huntsville">the FBI campus at Redstone Arsenal</a>, compare the drive to your authorized entrance. For Cummings Research Park, use the actual office entrance. A map pin in the middle of either campus can change which home looks closer.</p>
        <p>Here’s how I compare the tradeoff. If one home saves 12 minutes each way and you commute four days a week, that’s 96 minutes a week. Over 48 workweeks you’d save nearly 77 hours. Those are example numbers. Use your own drive times before deciding what a shorter trip is worth.</p>
        <p><Link href="/areas/madison">Explore Madison</Link> · <Link href="/areas/south-huntsville">Explore South Huntsville</Link> · <Link href="/areas/village-of-providence">Explore Village of Providence</Link></p>
        <p>I’m Becca Travis, an Associate Broker with Coldwell Banker First. <Link href="/consult">Send me two listing links and your move month</Link> and I’ll help compare the properties in English or Brazilian Portuguese. Keep work access details private.</p>
      </section>
      <p style={{textAlign:'center',padding:20}}><Link href="/cummings-research-park">Watch the Research Park commute walkthrough</Link> · <Link href="/consult?intent=qa">Bring a relocation question</Link></p>
      <AddressCheck />
      <section id="explore" className="content">
        <div className="heading">
          <h2>Where will you work?</h2>
          <p>
            Select a location for a practical place to begin. Then compare actual
            addresses at the times you expect to travel.
          </p>
        </div>
        <div className="selector" role="group" aria-label="Choose a work area">
          {destinations.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="selected" aria-live="polite">
          <div>
            <h3>{destination.name}</h3>
            <p>{destination.detail}</p>
            <div className="source-links">
              {destination.sources.map(source => (
                <a
                  key={source.href}
                  href={source.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {source.label} ↗
                </a>
              ))}
            </div>
          </div>
          <div className="areas">
            <h4>Explore communities</h4>
            <p>
              These are starting points for your search. The best fit depends on the
              address and your priorities.
            </p>
            {destination.areas.map(area => (
              <Link key={area.href} href={area.href}>
                {area.label} →
              </Link>
            ))}
          </div>
        </div>
        <div className="action-row">
          <a
            className="primary"
            href={`sms:+12563189066?body=${encodeURIComponent(textMessage)}`}
          >
            Text Becca about this move
          </a>
          <span>Opens a message for you to review and send.</span>
        </div>
      </section>
      <section className="content checklist">
        <div className="heading">
          <h2>Three details worth checking early</h2>
        </div>
        <div className="check-grid">
          <article>
            <h3>Test your commute</h3>
            <p>
              Map the exact home to the assigned entrance during your expected travel
              times. Allow for gate access, parking and changing schedules.
            </p>
            <a
              href="https://home.army.mil/redstone/"
              target="_blank"
              rel="noreferrer noopener"
            >
              Check Redstone updates ↗
            </a>
          </article>
          <article>
            <h3>Compare the full cost</h3>
            <p>
              Ask about taxes, insurance, utilities and financing for each address. Use
              written loan offers to compare actual terms.
            </p>
            <Link href="/mortgage-offer-comparison">Compare mortgage offers →</Link>
          </article>
          <article>
            <h3>Ask about your VA benefits</h3>
            <p>
              Some eligible borrowers are exempt from the VA funding fee. Ask your lender
              to confirm your certificate of eligibility and fee status.
            </p>
            <a
              href="https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/"
              target="_blank"
              rel="noreferrer noopener"
            >
              Read VA funding fee guidance ↗
            </a>
          </article>
        </div>
      </section>
      <section className="content" style={{lineHeight:1.8}}>
<h2>How to use a two-day house-hunting trip</h2>
<p><Link href="/move-tools#tour">Print a tour itinerary</Link> · <Link href="/consult">Request a tour planning call</Link> · <Link href="/consult?intent=qa">Request a relocation Q&amp;A</Link></p>
<p>Pick two areas and a few addresses before you book. Give each home the same checks so it’s easier to see what you’d be trading for a shorter commute, more space or a different monthly payment.</p>
<p><strong>Before you arrive.</strong> Make a short list with the property address, your work entrance and the one thing you need to confirm at each home. Pull up the parcel first so you know which city or county offices to ask about permits and utilities.</p>
<p><strong>Day one · Test the routine.</strong> Drive from the shortlist to work when you’d normally start or finish. Leave time for the route you’d use every day, including the assigned gate if you’ll be working on the Arsenal.</p>
<p><strong>Day two · Revisit your finalists.</strong> Look at the two strongest options again. Compare your notes on layout, parking and maintenance. Write down any question about drainage, repairs or costs that needs an answer before you consider an offer.</p>
<p><Link href="/north-alabama-property-research">Check a parcel</Link> · <Link href="/agenciamento/alabama#huntsville-madison" lang="pt-BR">Guia em português</Link> · <Link href="/planning-tools">Plan your move</Link></p></section>
      <section className="contact-band">
        <div>
          <h2>Let’s make your move feel manageable.</h2>
          <p>
            Tell me where you are headed and what matters to you. We can start with a few
            areas and make a plan from there.
          </p>
        </div>
        <Link className="primary" href="/contact-us?intent=relocation">
          Contact Becca
        </Link>
      </section>
      <style jsx>{`
        .relocation {
          color: #30272c;
          background: #fff;
        }
        .hero {
          background: #f8eeea;
          padding: 64px 24px;
        }
        .hero-inner {
          max-width: 1160px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 56px;
          align-items: center;
        }
        h1 {
          color: #59223f;
          font-size: clamp(38px, 5vw, 60px);
          line-height: 1.08;
          font-weight: 500;
          letter-spacing: -0.04em;
          margin: 0;
        }
        .intro {
          color: #51474d;
          font-size: 17px;
          line-height: 1.7;
          margin: 20px 0 0;
        }
        .actions,
        .action-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 18px;
          margin-top: 28px;
        }
        .actions a,
        .source-links a,
        .areas :global(a),
        .check-grid :global(a) {
          color: #6d294c;
          font-size: 14px;
          font-weight: 600;
          text-underline-offset: 4px;
        }
        .relocation :global(.primary) {
          background: #6d294c;
          color: white !important;
          border-radius: 999px;
          display: inline-block;
          padding: 13px 19px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
        }
        .relocation :global(.primary:hover) {
          background: #54203b;
        }
        .hero-photo {
          position: relative;
          aspect-ratio: 1.45;
          overflow: hidden;
          border-radius: 12px;
          margin: 0;
          box-shadow: 0 18px 45px rgba(67, 35, 51, 0.12);
        }
        .content {
          max-width: 1160px;
          padding: 72px 24px;
          margin: 0 auto;
        }
        .heading {
          max-width: 740px;
          margin-bottom: 28px;
        }
        h2 {
          color: #3a2d33;
          font-size: clamp(28px, 3.3vw, 38px);
          line-height: 1.18;
          font-weight: 500;
          margin: 0;
        }
        .heading > p,
        .selected p,
        .areas p,
        .check-grid p,
        .contact-band p {
          color: #655a60;
          font-size: 15px;
          line-height: 1.7;
          margin: 12px 0 0;
        }
        .selector {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }
        .selector button {
          text-align: left;
          border: 1px solid #e3d6dc;
          border-radius: 12px;
          padding: 16px;
          background: #fff;
          color: #513446;
          font-size: 14px;
          font-weight: 600;
        }
        .selector button[aria-pressed='true'] {
          background: #6d294c;
          color: #fff;
          border-color: #6d294c;
        }
        .selector button:focus-visible,
        a:focus-visible {
          outline: 3px solid #b56b90;
          outline-offset: 3px;
        }
        .selected {
          border: 1px solid #eadfe4;
          border-radius: 16px;
          padding: 30px;
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 40px;
          margin-top: 16px;
        }
        .selected h3 {
          font-size: 25px;
          color: #46293a;
          font-weight: 500;
          line-height: 1.25;
          margin: 0;
        }
        .source-links {
          display: flex;
          gap: 10px 20px;
          flex-wrap: wrap;
          margin-top: 20px;
        }
        .areas {
          background: #fbf5f7;
          border-radius: 12px;
          padding: 20px;
        }
        .areas h4 {
          font-size: 17px;
          color: #46293a;
          margin: 0;
        }
        .areas :global(a) {
          display: block;
          text-decoration: underline;
          padding: 6px 0;
          margin-top: 8px;
        }
        .action-row span {
          color: #75676e;
          font-size: 12px;
        }
        .checklist {
          padding-top: 20px;
        }
        .check-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .check-grid article {
          border-top: 2px solid #dfc4d1;
          padding: 20px 4px;
        }
        .check-grid article > span {
          color: #99627e;
          font-size: 12px;
          font-weight: 700;
        }
        .check-grid h3 {
          color: #46293a;
          font-size: 20px;
          margin: 10px 0 0;
        }
        .check-grid :global(a) {
          display: inline-block;
          margin-top: 16px;
        }
        .contact-band {
          background: #f7eee9;
          padding: 48px max(24px, calc((100vw - 1112px) / 2));
          display: flex;
          gap: 32px;
          align-items: center;
          justify-content: space-between;
        }
        .contact-band > div {
          max-width: 700px;
        }
        @media (max-width: 800px) {
          .hero-inner {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .selector {
            grid-template-columns: repeat(2, 1fr);
          }
          .selected {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .check-grid {
            grid-template-columns: 1fr;
          }
          .contact-band {
            flex-direction: column;
            align-items: flex-start;
          }
        }
        @media (max-width: 560px) {
          .hero {
            padding: 44px 20px;
          }
          .content {
            padding: 50px 20px;
          }
          .selected {
            padding: 20px;
          }
          .selector button {
            padding: 13px;
          }
        }
      `}</style>
    </main>
  )
}
