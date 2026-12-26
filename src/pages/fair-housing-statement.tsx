import Link from 'next/link'
import { MetaSEO } from '@/common'

export default function FairHousingStatement() {
  return (
    <main>
      <MetaSEO
        canonicalPath="/fair-housing-statement"
        title="Fair Housing Statement | Becca Travis"
        description="Learn about equal access to housing, responsibilities in a home search and how to report housing discrimination directly to HUD."
        image="/apple-touch-icon.png"
        alt="Becca Travis logo"
      />
      <article>
        <h1>Fair housing statement</h1>
        <p className="lead">
          I support equal housing opportunity. You set the priorities for your search,
          from your budget and daily route to the features you need in a home.
        </p>
        <p>
          The federal Fair Housing Act prohibits discrimination in the sale, rental and
          financing of housing based on race, color, national origin, religion, sex,
          disability or familial status.
        </p>
        <section>
          <h2>Report housing discrimination</h2>
          <p>
            You can{' '}
            <a href="https://www.hud.gov/reporthousingdiscrimination">
              report discrimination directly to the U.S. Department of Housing and Urban
              Development (HUD)
            </a>{' '}
            or call <a href="tel:+18006699777">1-800-669-9777</a>. HUD accepts relay
            calls. You can contact HUD without contacting me first.
          </p>
        </section>
        <h2>What to expect during a search</h2>
        <p>
          Sellers, landlords and real estate professionals must follow fair housing laws.
          That includes how they advertise homes, describe availability, offer showings
          and set terms. An agent must decline instructions to discriminate.
        </p>
        <p>
          If a school assignment matters to you, I can help you find the district’s
          address lookup. Check each property for the school year you need and confirm the
          assignment with the district.
        </p>
        <p>
          To request help using this site or information in a different format, see{' '}
          <Link href="/accessibility-statement">accessibility assistance</Link>.
        </p>
        <h2>Federal protections</h2>
        <ul>
          <li>
            The{' '}
            <a href="https://uscode.house.gov/us/usc/119-118/t42/s1982/">
              Civil Rights Act of 1866
            </a>{' '}
            protects equal property rights regardless of race, including the right to buy,
            sell and lease property.
          </li>
          <li>
            The{' '}
            <a href="https://www.justice.gov/crt/fair-housing-act-1">Fair Housing Act</a>,
            Title VIII of the Civil Rights Act of 1968, as amended, protects access to
            housing. The 1988 amendments added protections for disability and familial
            status.
          </li>
          <li>
            <a href="https://www.ada.gov/topics/title-iii/">
              Title III of the Americans with Disabilities Act
            </a>{' '}
            protects people with disabilities from discrimination at covered businesses
            open to the public.
          </li>
          <li>
            The{' '}
            <a href="https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/credit-discrimination-is-illegal/">
              Equal Credit Opportunity Act
            </a>{' '}
            prohibits credit discrimination based on race, color, religion, national
            origin, sex, marital status or age, provided the applicant can legally enter a
            contract. It also protects applicants who receive income from public
            assistance or exercise rights in good faith under the Consumer Credit
            Protection Act.
          </li>
        </ul>
      </article>
      <style jsx>{`
        article {
          max-width: 49rem;
          margin: 0 auto;
          padding: clamp(2rem, 6vw, 4.5rem) clamp(1.1rem, 5vw, 2.5rem) 5rem;
          color: #342e35;
          font-size: 1.0625rem;
          line-height: 1.75;
          overflow-wrap: anywhere;
        }
        h1,
        h2 {
          color: #58243c;
          font: 400 clamp(1.56rem, 7.7vw, 2.75rem) / 1.15 Georgia, serif;
          letter-spacing: -0.025em;
        }
        h2 {
          margin-top: 2rem;
          font-size: clamp(1.35rem, 4vw, 1.8rem);
        }
        p,
        li {
          margin-top: 0.85rem;
        }
        .lead {
          font-size: 1.16rem;
        }
        section {
          border-block: 1px solid #d8c3c7;
          margin-top: 1.75rem;
          padding-bottom: 1.5rem;
        }
        section h2 {
          margin-top: 1.5rem;
        }
        ul {
          padding-left: 1.25rem;
        }
        li {
          list-style: disc;
          padding-left: 0.3rem;
        }
        article :global(a) {
          color: #70234b;
          text-decoration: underline;
          text-underline-offset: 0.18em;
        }
      `}</style>
    </main>
  )
}
