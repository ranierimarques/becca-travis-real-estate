import Link from 'next/link'
import { MetaSEO } from '@/common'

export default function Guide() {
  return (
    <main className="btGuide">
      <MetaSEO
        canonicalPath="/cummings-research-park"
        title="Which home is closer to your workday at Cummings Research Park? | Becca Travis"
        description="Compare two Huntsville or Madison homes by office entrance, weekday travel time and monthly cost. Watch a captioned guide or use the printable worksheet."
        image="/huntsville-park.webp"
        alt="Park in Huntsville, Alabama"
      />
      <article>
        <h1>Which home is closer to your workday at Cummings Research Park?</h1>

        <p>
          One house costs $150 less a month. The other saves ten minutes each way. If you
          drive in four days a week for 48 weeks, that’s a choice between $1,800 and 64
          hours a year, before fuel. Which would you keep?
        </p>
        <p>
          <Link href="/move-tools#compare" className="action">
            Compare two trips and print the results
          </Link>
        </p>
        <h2>Pick the right finish line</h2>
        <p>
          Start with your office entrance. A map pin for the entire park can hide the last
          stretch to your desk. Use the{' '}
          <a href="https://cummingsresearchpark.com/about/">Research Park overview</a> to
          orient yourself around Calhoun’s Huntsville campus or Bridge Street, then
          confirm the entrance you actually use.
        </p>
        <p>
          Comparing <Link href="/areas/village-of-providence">Village of Providence</Link>{' '}
          with <Link href="/areas/madison">Madison</Link>? Test the turns from your
          specific street. Try the return trip with your usual grocery stop. If you split
          time between sites, run a{' '}
          <Link href="/jetplex-and-redstone-relocation">
            separate Jetplex or Redstone comparison
          </Link>
          .
        </p>
        <h2>Try the weekday test</h2>
        <p>
          This one-minute narrated planning guide uses illustrated steps. You can also
          read the full text below.
        </p>
        <video
          controls
          playsInline
          preload="none"
          poster="/huntsville-park.webp"
          aria-label="How to compare two weekday commutes"
        >
          <source src="/commute-check.mp4" type="video/mp4" />
          <track
            default
            kind="captions"
            src="/commute-check.vtt"
            srcLang="en"
            label="English"
          />
        </video>
        <details>
          <summary>Read the video transcript</summary>
          <p>
            Compare two homes near Cummings Research Park in Huntsville. Start with your
            actual office entrance, not the middle of the park.
          </p>
          <p>
            From the first home, follow your usual route to work. Time the turns, parking
            and walk to your building. Take notes only after parking.
          </p>
          <p>
            Compare both routes at the same hour on similar weekdays. If you work at
            Redstone Arsenal, check your authorized gate and hours first.
          </p>
          <p>
            Try the return trip when you normally leave. Include a stop you make often. A
            weekend test can miss a difficult left turn at rush hour.
          </p>
          <p>
            Ten extra minutes each way, four days a week for forty eight weeks, adds up to
            sixty four hours a year. Use your own times before choosing.
          </p>
          <p>
            At Becca Travis dot com, open Moving Worksheets. Compare the travel time and
            monthly cost. Keep private workplace details off the contact form.
          </p>
        </details>
        <h2>Bring two listings to our call</h2>
        <p>
          Write down each home’s monthly payment, taxes, insurance and association dues,
          counting each expense once. Add your own drive times. I’ll help you decide which
          home to tour first and what to verify before making an offer.
        </p>
        <p>
          <Link href="/consult">Compare two listings with Becca Travis</Link> or{' '}
          <Link href="/consult?intent=qa">ask a relocation question</Link>. Keep private
          workplace details off the form.
        </p>
        <p>
          Becca Travis · Coldwell Banker First ·{' '}
          <a href="tel:+12563189066">256-318-9066</a>
        </p>
      </article>
      <style>{`
.btGuide{background:#fcf8f5;color:#422333;line-height:1.65;padding:clamp(145px,16vw,195px) 6% 110px;font-size:18px}
.btGuide article{max-width:740px;margin:auto}
.btGuide h1,.btGuide h2{line-height:1.16;letter-spacing:-.025em}
.btGuide h1{font-size:clamp(2rem,5vw,3.6rem)}
.btGuide h2{font-size:clamp(1.45rem,3vw,2rem);margin-top:2rem}
.btGuide p{margin:1.1rem 0}
.btGuide a,.btGuide summary{color:#75234d;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.btGuide details{padding:16px;background:white;border-radius:8px}
.btGuide video{width:100%;background:#321526;border-radius:12px}
.btGuide .action{display:inline-block;padding:14px 18px;background:#762954;color:white;border-radius:8px;text-decoration:none}
`}</style>
    </main>
  )
}
