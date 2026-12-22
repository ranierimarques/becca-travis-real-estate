import Link from 'next/link'
import { MetaSEO } from '@/common'

const title = 'Huntsville and Madison County housing market | November 2026'
const path = '/market-brief'
const sources = [
  'https://haar.realtor/nov26/',
  'https://valleymls-public.stats.showingtime.com/docs/mmi/x/HuntsvilleMadisonCounty?src=map#page=2',
  'https://haar.realtor/wp-content/uploads/2026/11/26-Q3-Econ-Report-2.pdf',
]

export default function MarketBrief() {
  return (
    <main className="market">
      <MetaSEO
        canonicalPath={path}
        title={title}
        description="November 2026 Huntsville and Madison County closed sales, median price and time on market, with an October comparison of single-family homes, townhouses and condos."
        image="/images/home-inspiration/living-room-fireplace.webp"
        alt="Living room with a fireplace"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: title,
            author: {
              '@type': 'Person',
              '@id': 'https://beccatravis.com/#becca-travis',
              name: 'Becca Travis',
              url: 'https://beccatravis.com/why-becca',
            },
            mainEntityOfPage: 'https://beccatravis.com' + path,
            citation: sources,
          }),
        }}
      />
      <article id="2026-11">
        <h1>What sold in Huntsville and Madison County?</h1>
        <p>
          By <Link href="/why-becca">Becca Travis</Link> · Coldwell Banker First ·
          Reviewed <time dateTime="2026-12-21">December 21, 2026</time>
        </p>
        <p>
          Across the Huntsville and Madison County reporting area, 478 homes sold in
          November at a median price of <strong>$345,000</strong>. Homes spent an average
          of 61 days on the market. The area had 2,741 active listings.
        </p>
        <p>
          If you have a transfer date, work backward from it. Allow time for inspections,
          financing and closing after you accept an offer. The 61 days describe marketing
          time alone.
        </p>
        <p>
          <a href={sources[0]}>
            Huntsville Area Association of REALTORS® November report
          </a>
          , published December 15. The figures above cover the Huntsville and Madison
          County section only. The wider ValleyMLS region recorded a different median of
          $315,000.
        </p>
        <section>
          <h2>What can one closed sale tell you?</h2>
          <p>Here are three detached house transactions from my public sales history. Each is one observation. The dates, size and locations differ, so these homes cannot establish what your home is worth.</p>
          <table><caption>North Alabama houses · one sale per row</caption><thead><tr><th scope="col">City and closing</th><th scope="col">Size</th><th scope="col">Sale price</th></tr></thead>
          <tbody><tr><th scope="row">Huntsville, July 8, 2026</th><td>4,795 sq ft</td><td>$727,000</td></tr>
          <tr><th scope="row">Harvest, Oct 24, 2025</th><td>2,160 sq ft</td><td>$400,000</td></tr>
          <tr><th scope="row">Madison, May 26, 2025</th><td>2,295 sq ft</td><td>$415,000</td></tr></tbody></table>
          <p><a href="https://www.homes.com/real-estate-agents/becca-travis/0ybs8m2/">Homes.com transaction history</a>, checked December 22, 2026. <Link href="/contact-us?intent=seller">Request sales matched to your home</Link> for a closer comparison.</p>
        </section>
        <section id="property-types">
          <h2>How does property type change the comparison?</h2>
          <p>
            Here is a separate October breakdown for buyers weighing a detached house
            against a townhouse or condo. The two groups differ in size, location and
            features, so their price gap alone cannot tell you how much you would save.
          </p>
          <table>
            <caption>October 2026 · Huntsville and Madison County</caption>
            <thead>
              <tr>
                <th scope="col">Home type</th>
                <th scope="col">Sales</th>
                <th scope="col">Median price</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Single-family, including patio homes</th>
                <td>527</td>
                <td>$337,897</td>
              </tr>
              <tr>
                <th scope="row">Townhouses and condos</th>
                <td>30</td>
                <td>$268,950</td>
              </tr>
            </tbody>
          </table>
          <p>
            Only 30 townhouses and condos closed that month. A handful of sales in one
            development can move that median. Compare units with similar association fees
            and check what those fees cover before comparing monthly costs.
          </p>
          <p>
            <a href={sources[1]}>ValleyMLS monthly report via ShowingTime (PDF)</a>, pages
            2–3, October edition as of November 8, 2026. This link updates with each
            release. The reporting area uses high school zones and extends beyond
            Huntsville city limits.
          </p>
        </section>
        <section>
          <h2>Comparing a new build with a resale?</h2>
          <p>
            The University of Alabama in Huntsville team counted 637 new construction
            sales among 2,097 Madison County closings from July through September 2026.
            That is roughly three in ten. Ask for recent resales and new builds
            separately, then check what each builder includes in the price.
          </p>
          <p>
            <a href={sources[2]}>Read the third-quarter Madison County report (PDF)</a> or{' '}
            <Link href="/move-tools#builder">compare builder incentives</Link>.
          </p>
        </section>
        <section className="request">
          <h2>Get a comparison for your home</h2>
          <p>
            Tell me your neighborhood, property type, approximate square footage and
            target move month. I’ll look for recent nearby sales and explain which
            differences matter, including condition, lot size and concessions where
            available.
          </p>
          <p>
            <Link href="/contact-us?intent=planning-help&tool=local%20closed-sales%20comparison">
              Request comparable sales
            </Link>{' '}
            or call <a href="tel:+12563189066">256-318-9066</a>.
          </p>
        </section>
      <p><a href="/huntsville-market.json" download>Download the figures as JSON</a> · <a href="/market.atom" rel="alternate" type="application/atom+xml">Subscribe via Atom</a></p>
      </article>
      <style jsx>{`
        .market {
          background: #fff;
          color: #352a33;
          padding: clamp(28px, 6vw, 80px) 20px 90px;
          font-size: 1.1rem;
          line-height: 1.65;
          overflow-wrap: anywhere;
        }
        article {
          max-width: 760px;
          margin: auto;
        }
        .issue {
          color: #802754;
          font-weight: 700;
          letter-spacing: 0.04em;
        }
        h1,
        h2 {
          line-height: 1.16;
          letter-spacing: -0.02em;
        }
        h1 {
          font-size: clamp(2rem, 5vw, 3.5rem);
        }
        h2 {
          font-size: clamp(1.45rem, 3vw, 2rem);
        }
        section {
          margin-top: 2.4rem;
          scroll-margin-top: 8rem;
        }
        p {
          margin: 1rem 0;
        }
        article :global(a) {
          color: #792445;
          text-decoration: underline;
          text-underline-offset: 0.17em;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          font-variant-numeric: tabular-nums;
          font-size: clamp(1rem, 2vw, 1.1rem);
        }
        caption {
          font-weight: 700;
          text-align: left;
          padding-bottom: 0.65rem;
        }
        th,
        td {
          padding: clamp(5px, 1.6vw, 16px);
          border-bottom: 1px solid #bcaaaf;
          text-align: right;
        }
        th:first-child {
          text-align: left;
        }
        td {
          white-space: nowrap;
        }
        thead,
        .request {
          background: #fff2e9;
        }
        .request {
          padding: clamp(16px, 3vw, 32px);
          border-radius: 16px;
        }
      `}</style>
    </main>
  )
}
