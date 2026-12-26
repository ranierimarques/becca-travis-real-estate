import Link from 'next/link'
import { useState } from 'react'
import { MetaSEO } from '@/common'

// Keep all arithmetic in whole cents, including ties and shortfalls.
function cents(input: string) {
  const text = input.trim()
  if (!/^\$?(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{0,2})?|\.\d{1,2})$/.test(text))
    return NaN
  const [whole, fraction = ''] = text.replace(/[$,]/g, '').split('.')
  const value = Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
  return value <= 10000000000 ? value : NaN
}

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const dollars = (amount: number) => money.format(amount / 100)

const paths = ['Self-managed sale', 'Limited service', 'Full service']
const amounts = [
  'Sale price',
  'Marketing and fees',
  'Repairs and buyer credits',
  'Closing and carrying costs',
]
const examples = [
  ['400000', '1500', '1500', '1000'],
  ['403000', '4500', '1500', '1000'],
  ['410000', '11500', '1500', '1000'],
]
const startingPayoff = '240000'

function proceeds(row: string[], payoff: number) {
  const [price, fees, repairs, closing] = row.map(cents)
  return price > 0 ? price - fees - repairs - closing - payoff : NaN
}

function compare(totals: number[]) {
  if (!totals.every(Number.isFinite))
    return 'Check the highlighted amounts to finish the comparison. Enter 0 for costs you do not expect.'
  const highest = Math.max(...totals)
  const lowest = Math.min(...totals)
  const leaders = paths.filter((_, i) => totals[i] === highest)
  const shortfall =
    lowest < 0 ? ' A negative estimate means you may need cash to close.' : ''
  if (leaders.length === paths.length)
    return 'All three estimates match at ' + dollars(highest) + '.' + shortfall
  const result =
    leaders.length === 2
      ? leaders.join(' and ') + ' tie at '
      : leaders[0] + ' has the highest estimate at '
  return (
    result +
    dollars(highest) +
    '. The difference between the highest and lowest estimates is ' +
    dollars(highest - lowest) +
    '.' +
    shortfall
  )
}

function Amount({
  label,
  value,
  change,
  positive = false,
}: {
  label: string
  value: string
  change: (next: string) => void
  positive?: boolean
}) {
  const amount = cents(value)
  const invalid = !Number.isFinite(amount) || (positive && amount === 0)
  return (
    <label>
      {label}
      <input
        type="text"
        inputMode="decimal"
        autoComplete="off"
        required
        aria-invalid={invalid}
        value={value}
        onChange={event => change(event.target.value)}
      />
      <span className="printed">{invalid ? 'Check amount' : dollars(amount)}</span>
      {invalid && (
        <span className="amountError">
          {positive ? 'Enter a price above zero.' : 'Enter zero or a positive amount.'}{' '}
          Use up to two decimal places and a maximum of $100 million.
        </span>
      )}
    </label>
  )
}

function SaleWorksheet() {
  const [rows, setRows] = useState(examples)
  const [payoff, setPayoff] = useState(startingPayoff)
  const totals = rows.map(row => proceeds(row, cents(payoff)))
  const updated =
    payoff !== startingPayoff ||
    rows.some((row, i) => row.some((value, j) => value !== examples[i][j]))
  return (
    <section id="sale-worksheet" aria-labelledby="worksheet-title">
      <h2 id="worksheet-title">What would you keep from each sale?</h2>
      <p>
        I set these hypothetical prices and expenses so all three options start even.
        Change one price or fee and see what happens. These figures are examples only.
        Fees and services depend on what you agree to in writing.
      </p>
      <p>
        Use dollars and cents. I subtract each column’s costs and the same mortgage payoff
        from its sale price. Count each expense once. If your closing dates differ, ask
        your lender for updated payoff amounts and run each date separately.
      </p>
      <div className="payoff">
        <Amount
          label="Mortgage payoff for all three (USD)"
          value={payoff}
          change={setPayoff}
        />
        <p>
          Use 0 if the home is paid off. The worksheet runs in your browser and does not
          send your entries to me.
        </p>
      </div>
      <div className="paths">
        {paths.map((name, i) => (
          <fieldset key={name}>
            <legend>{name}</legend>
            {amounts.map((label, j) => (
              <Amount
                key={label}
                label={label}
                value={rows[i][j]}
                positive={j === 0}
                change={next =>
                  setRows(current =>
                    current.map((row, r) =>
                      r === i ? row.map((v, c) => (c === j ? next : v)) : row
                    )
                  )
                }
              />
            ))}
            <p className="net">
              Estimated proceeds
              <strong>
                {Number.isFinite(totals[i]) ? dollars(totals[i]) : 'Check amounts'}
              </strong>
            </p>
          </fieldset>
        ))}
      </div>
      <p role="status" aria-atomic="true" className="difference">
        {compare(totals)}
      </p>
      <div className="actions">
        <button
          type="button"
          onClick={() => window.print()}
          disabled={!totals.every(Number.isFinite)}
        >
          Print comparison
        </button>
        <button
          type="button"
          disabled={!updated}
          onClick={() => {
            setRows(examples)
            setPayoff(startingPayoff)
          }}
        >
          Restore example
        </button>
      </div>
      <p className="printed">
        {updated ? 'Edited estimates' : 'Original hypothetical example'} · Becca Travis ·
        Coldwell Banker First · 256-318-9066
      </p>
    </section>
  )
}

const fields = [
  'Expected sale price on your own',
  'Total costs selling on your own',
  'Total costs with a listing agent',
]
function BreakEven() {
  const [values, setValues] = useState(['400000', '4000', '14000'])
  const [price, owner, listed] = values.map(cents)
  const target = price - owner + listed
  const valid =
    [price, owner, listed].every(Number.isFinite) && owner <= price && price > 0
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
            max="100000000"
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
          : 'Enter a positive price and both costs in dollars and cents, up to $100 million each. Costs must be at least zero. Owner costs cannot exceed your price.'}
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
    <main className="btOwner">
      <MetaSEO
        canonicalPath="/fsbo-huntsville-al"
        title="For Sale by Owner in Huntsville, AL | Becca Travis"
        description="Compare estimated proceeds from a self-managed Huntsville home sale, limited service or full service. Test your break-even price and print the worksheet."
        image="/images/home-inspiration/living-room-fireplace.webp"
        alt="Living room with fireplace"
      />
      <h1>For sale by owner in Huntsville, AL</h1>
      <p>
        Thinking of selling your home yourself? Start with the amount you need to walk
        away with and the date you need to move.
      </p>
      <SaleWorksheet />
      <p>
        Want to work backward from your own sale price? This separate calculator uses its
        own example. Enter the total costs for the two plans you want to compare.
      </p>
      <BreakEven />
      <p>
        <Link href="/home-repair-planner">Check what each repair quote covers</Link>{' '}
        before you include that work in your costs.
      </p>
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
      <style jsx global>{`
.btOwner{max-width:990px;margin:auto;padding:clamp(16px,4vw,46px);line-height:1.65;color:#352a33;background:white}
.btOwner h1,.btOwner h2{color:#632045;line-height:1.2;margin:.75em 0 .4em}
.btOwner h1{font-size:clamp(2rem,5vw,3.4rem)}
.btOwner h2{font-size:clamp(1.45rem,3.5vw,2rem)}
.btOwner p{margin:.8em 0;max-width:76ch}
.btOwner a{color:#76224f;text-decoration:underline;text-underline-offset:.2em}
.btOwner #sale-worksheet{scroll-margin-top:100px;border-top:3px solid #89335e;border-bottom:1px solid #d7c2cb;margin:28px 0;padding-bottom:22px;font-variant-numeric:tabular-nums}
.btOwner .payoff{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;margin:18px 0}
.btOwner .payoff label{flex:1 1 280px}
.btOwner .payoff p{flex:1 1 280px;font-size:14px;margin:0}
.btOwner .paths{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.btOwner fieldset{min-width:0;padding:4px 15px 16px;border:1px solid #c4a5b5;border-radius:10px}
.btOwner legend{color:#76224f;font-weight:700;font-size:17px;padding:0 5px}
.btOwner label{display:block;font-size:14px;font-weight:600;min-width:0}
.btOwner fieldset label{margin-top:12px}
.btOwner input{display:block;width:100%;color:#352a33;border:1px solid #886479;background:white;padding:8px 10px;border-radius:5px;font-weight:400;font-size:16px;margin-top:4px}
.btOwner [aria-invalid=true]{border:2px solid #a32227}
.btOwner .amountError{display:block;font-size:13px;color:#9b1721;margin-top:4px}
.btOwner .net{font-size:14px;color:#632045;margin:16px 0 0;border-top:1px solid #d7c2cb;padding-top:10px}
.btOwner .net strong{display:block;font-size:clamp(17px,2.3vw,23px);line-height:1.4}
.btOwner .difference{border-radius:6px;padding:14px 18px;font-weight:600;background:#fff2e8;max-width:none}
.btOwner .actions{display:flex;flex-wrap:wrap;gap:12px}
.btOwner button{padding:10px 16px;background:#79234e;color:white;border-radius:5px;border:1px solid #79234e;font-weight:600}
.btOwner button+button{background:white;color:#79234e}
.btOwner button:disabled{background:#f2eeef;color:#685761;border-color:#b7a2ad;cursor:default}
.btOwner .printed{display:none}
@media screen and (max-width:780px){
  .btOwner .paths{grid-template-columns:1fr}
  .btOwner fieldset label{display:grid;grid-template-columns:1fr minmax(115px,44%);gap:4px 10px;align-items:center;line-height:1.35}
  .btOwner .amountError{grid-column:1/-1}
  .btOwner .net{display:flex;gap:4px 10px;justify-content:space-between;align-items:center;flex-wrap:wrap}
}
@media print{
  #__next>:not(.btOwner),.btOwner>:not(#sale-worksheet):not(h1),.btOwner .actions,.btOwner input,.btOwner .amountError{display:none!important}
  .btOwner{max-width:none;padding:0;line-height:1.35;font-size:10pt}
  .btOwner #sale-worksheet{margin:12pt 0 0;padding:0}
  .btOwner h1{font-size:18pt}
  .btOwner h2{font-size:14pt}
  .btOwner .payoff{display:block;margin:8pt 0}
  .btOwner .payoff p{display:none}
  .btOwner .paths{gap:8pt}
  .btOwner fieldset{padding:7pt;break-inside:avoid}
  .btOwner legend,.btOwner .net strong{font-size:11pt}
  .btOwner label,.btOwner .net{font-size:9pt}
  .btOwner .printed{display:block;font-weight:400;font-size:10pt}
}
      `}</style>
    </main>
  )
}
