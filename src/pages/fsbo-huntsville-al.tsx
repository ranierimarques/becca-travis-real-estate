import Link from 'next/link'
import { useState } from 'react'
import { MetaSEO } from '@/common'

const fields = [
  'Expected sale price on your own',
  'Total costs selling on your own',
  'Total costs with a listing agent',
]
function BreakEven() {
  const [values, setValues] = useState(['400000', '4000', '14000'])
  const [price, owner, listed] = values.map(Number)
  const target = price - owner + listed
  const valid =
    values.every(
      x =>
        x.trim() !== '' &&
        Number.isFinite(Number(x)) &&
        Number(x) >= 0 &&
        Number(x) <= 100000000
    ) &&
    owner <= price &&
    price > 0
  const dollars = (x: number) =>
    x.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
  return (
    <section style={{ padding: '24px', background: '#fff4ed', borderRadius: 16 }}>
      <h2>What price would make listing worthwhile?</h2>
      <p>
        Start with these example amounts or enter your own. Include marketing, negotiated
        compensation, credits and extra months of carrying costs. Leave out expenses that
        are identical either way.
      </p>
      {fields.map((label, i) => (
        <label key={label} style={{ display: 'block', marginTop: 12 }}>
          {label} (USD)
          <input
            type="number"
            min="0"
            step="0.01"
            style={{
              display: 'block',
              border: '1px solid #784762',
              width: '100%',
              padding: 10,
              fontSize: 18,
              background: 'white',
            }}
            value={values[i]}
            onChange={event =>
              setValues(values.map((v, j) => (j === i ? event.target.value : v)))
            }
          />
        </label>
      ))}
      <p role="status" style={{ marginTop: 16, fontWeight: 600 }}>
        {valid
          ? 'A listed sale at ' +
            dollars(target) +
            ' would leave the same ' +
            dollars(price - owner) +
            ' before common expenses.'
          : 'Enter a positive price and both costs. Owner costs cannot exceed your price.'}
      </p>
      <p>
        If a fee depends on the sale price, update the dollar amount at the new price.
        These examples are not a fee quote.
      </p>
      <Link style={{ textDecoration: 'underline' }} href="/contact-us?intent=seller">
        Ask me for a line-by-line estimate
      </Link>
    </section>
  )
}
export default function OwnerSale() {
  return (
    <main
      style={{
        maxWidth: 760,
        margin: 'auto',
        padding: '48px 24px',
        lineHeight: 1.8,
        color: '#352a33',
        background: 'white',
      }}
    >
      <MetaSEO
        canonicalPath="/fsbo-huntsville-al"
        title="For Sale by Owner in Huntsville, AL | Becca Travis"
        description="Compare your estimated proceeds, showing schedule and move date before selling a Huntsville home yourself."
        image="/images/home-inspiration/living-room-fireplace.webp"
        alt="Living room with fireplace"
      />
      <h1>For sale by owner in Huntsville, AL</h1>
      <p>
        Thinking of selling your home yourself? Start with the amount you need to walk
        away with and the date you need to move.
      </p>
      <BreakEven />
      <h2>What would you still have to do?</h2>
      <p>
        Ask for a written list of what each quote includes. Who arranges photos, verifies
        showing requests, follows up after inspections and tracks the appraisal? For a
        flat fee or limited service, check which tasks remain yours and what you owe if
        the house does not sell.
      </p>
      <h2>Compare what you would keep</h2>
      <p>
        Write down two likely sale prices, one for a sale you manage and one for a listed
        sale. Use recent closed sales nearby with similar square footage, condition and
        lot size. Subtract your payoff, repairs, buyer credits, closing expenses and any
        agreed fees from each price.
      </p>
      <p>
        For example, an offer of $405,000 with a $9,000 buyer credit leaves $396,000
        before other expenses. A $400,000 offer without that credit leaves $4,000 more if
        the other terms match.
      </p>
      <p>
        <Link href="/move-tools#seller">Compare two offers after costs</Link> ·{' '}
        <Link href="/move-tools#transfer">Plan a sale before a transfer</Link>
      </p>
      <h2>What happens if your move comes first?</h2>
      <p>
        Decide who will handle showings, inspections and access for repairs after you
        leave. Add another month of carrying costs to your comparison and see whether that
        changes your choice.
      </p>
      <p>
        <Link href="/listing-planner">Make a selling plan</Link> or{' '}
        <Link href="/contact-us?intent=seller">ask Becca for a comparison</Link>. Start
        with your neighborhood, approximate size and move date.
      </p>
      <p>
        Becca Travis · Associate Broker · Coldwell Banker First ·{' '}
        <a href="tel:+12563189066">256-318-9066</a>
      </p>
    </main>
  )
}
