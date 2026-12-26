import Link from 'next/link'
import { useState } from 'react'
import { MetaSEO } from '@/common'

const trades = [
  {
    title: 'Heating and cooling',
    question: 'Does each quote cover the same equipment?',
    detail:
      'One bid for a heat pump may include the outdoor unit alone. Ask each contractor to list the indoor and outdoor model numbers, the thermostat and any duct work separately.',
    items: [
      'Equipment and installation',
      'Electrical or duct changes',
      'Removal of old equipment',
      'Startup tests and labor warranty',
    ],
    url: 'https://hacr.alabama.gov/licensees-seacrh/',
    link: 'Check an Alabama HVAC license',
  },
  {
    title: 'Plumbing',
    question: 'Who puts the room back together?',
    detail:
      'A plumber may need to open a wall to reach a pipe. Ask where the repair ends. A bid that includes patching, paint and cleanup may save you a second trip before the photographer arrives.',
    items: [
      'Parts and labor',
      'Access to the pipe or fixture',
      'Wall, floor and paint repairs',
      'Cleanup and labor warranty',
    ],
    url: 'https://pgfb.alabama.gov/consumers/',
    link: 'Check an Alabama plumbing license',
  },
]
function dollars(value: number) {
  return (value / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}
function cents(input: string) {
  const text = input.trim().replace(/^\$/, '')
  return /^(?:\d{1,8}|\d{1,3},\d{3}|\d{1,2},\d{3},\d{3})(?:\.\d{1,2})?$/.test(text)
    ? Math.round(Number(text.replace(/,/g, '')) * 100)
    : NaN
}
function QuotePair({ item }: { item: typeof trades[number] }) {
  const [values, setValues] = useState(['', '', '', ''])
  const [checks, setChecks] = useState<string[]>([])
  const totals = [0, 2].map(
    i => cents(values[i]) + (values[i + 1].trim() ? cents(values[i + 1]) : 0)
  )
  const ready = totals.every(Number.isFinite)
  const diff = totals[0] - totals[1]
  const issues = item.items.filter(x => !checks.includes(x))
  return (
    <section aria-label={item.title}>
      <h2>{item.question}</h2>
      <p>{item.detail}</p>
      <p>
        <a href={item.url}>{item.link}</a>
      </p>
      <h2>What will each job cost?</h2>
      <p>
        Use the written total, including tax. Add only charges left out of that total. A
        blank extra counts as zero. Leave unknowns on the checklist until you have a
        price.
      </p>
      <div className="pair">
        {['A', 'B'].map((letter, i) => (
          <fieldset key={letter}>
            <legend>Quote {letter}</legend>
            {['Written total (USD)', 'Extras (optional, USD)'].map((label, j) => {
              const index = 2 * i + j
              const invalid =
                !!values[index].trim() && !Number.isFinite(cents(values[index]))
              return (
                <label key={label}>
                  {label}
                  <input
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    maxLength={16}
                    value={values[index]}
                    aria-invalid={invalid}
                    aria-describedby={
                      invalid ? item.title.charAt(0) + 'err' + index : undefined
                    }
                    onChange={event =>
                      setValues(
                        values.map((v, k) => (k === index ? event.target.value : v))
                      )
                    }
                  />
                  {invalid && (
                    <span className="warning" id={item.title.charAt(0) + 'err' + index}>
                      Enter a nonnegative price up to $99,999,999.99 with at most two
                      decimal places.
                    </span>
                  )}
                </label>
              )
            })}
            <strong>
              Known cost {Number.isFinite(totals[i]) ? dollars(totals[i]) : '—'}
            </strong>
          </fieldset>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        {!ready
          ? 'Enter both written totals to see the difference.'
          : diff === 0
          ? 'The known costs are equal.'
          : 'Quote ' +
            (diff < 0 ? 'A' : 'B') +
            ' is ' +
            dollars(Math.abs(diff)) +
            ' lower on known costs.'}
        {ready && issues.length > 0
          ? ' Confirm the remaining items before you decide.'
          : ''}
      </div>
      <h2>What still needs a written answer?</h2>
      <p>
        Check an item once you know how both contractors handled it, including anything
        that does not apply.
      </p>
      {item.items.map(text => (
        <label className="check" key={text}>
          <input
            type="checkbox"
            checked={checks.includes(text)}
            onChange={e =>
              setChecks(
                e.target.checked ? [...checks, text] : checks.filter(x => x !== text)
              )
            }
          />
          {text}
        </label>
      ))}
      <p>
        Also ask who handles permits, what could change the price and when the work will
        be finished. Save the final invoice and any transferable warranty for the buyer.
      </p>
      <p>
        <a href="https://consumer.ftc.gov/articles/how-avoid-home-improvement-scam">
          Read the FTC’s advice on hiring a contractor
        </a>
      </p>
      <div className="actions">
        <button type="button" onClick={() => window.print()}>
          Print my comparison
        </button>
        <button
          type="button"
          onClick={() => {
            setValues(['', '', '', ''])
            setChecks([])
          }}
        >
          Clear this comparison
        </button>
      </div>
    </section>
  )
}
export default function RepairPlanner() {
  const [choice, setChoice] = useState(0)
  return (
    <main className="repairs">
      <MetaSEO
        canonicalPath="/home-repair-planner"
        title="Compare Huntsville HVAC and Plumbing Quotes | Becca Travis"
        description="Compare two written repair quotes before listing a Huntsville home. Check costs, missing work and Alabama contractor licenses. Print your comparison privately."
        image="/apple-touch-icon.png"
        alt="Becca Travis logo"
      />
      <article>
        <h1>Which repairs belong in your selling budget?</h1>
        <p className="intro">
          Two quotes can cover different jobs. Before you list a home in Huntsville or
          Madison, put the estimates side by side and check what each price leaves out.
        </p>
        <p>
          Your figures stay in this page. No sign-up is required. Reloading clears the
          worksheet.
        </p>
        <div role="group" aria-label="Choose a trade" className="choices">
          {trades.map((item, i) => (
            <button
              key={item.title}
              type="button"
              aria-pressed={choice === i}
              onClick={() => setChoice(i)}
            >
              {item.title}
            </button>
          ))}
        </div>
        {trades.map((item, i) => (
          <div hidden={choice !== i} key={item.title}>
            <QuotePair item={item} />
          </div>
        ))}
        <aside>
          <h2>Should I do the work before I list?</h2>
          <p>
            I can help you compare the timing and cost of repairs with your selling plans.
            Your numbers stay here. A separate request lets me reply by email. It won’t
            send your details to a contractor.
          </p>
          <Link href="/consult?intent=repairs">
            Ask Becca about repairs before selling
          </Link>
          <Link href="/fsbo-huntsville-al#sale-worksheet">
            Compare estimated proceeds from three ways to sell
          </Link>
        </aside>
        <p>Becca Travis · Associate Broker · Coldwell Banker First</p>
      </article>
      <style jsx global>{`
    .repairs{color:#352733;background:#fdfaf7;padding:clamp(34px,6vw,88px) 6%;line-height:1.68;font-size:17px}
    .repairs article{max-width:810px;margin:auto}
    .repairs h1,.repairs h2,.repairs legend{color:#58243c;letter-spacing:-.025em;font-weight:500;line-height:1.15}
    .repairs h1{font-size:clamp(34px,5vw,56px);max-width:720px}
    .repairs h2{font-size:clamp(25px,3vw,34px);margin:36px 0 12px}
    .repairs p{margin:14px 0}.repairs .intro{font-size:1.15em}
    .repairs a{color:#692c49;text-decoration:underline;text-underline-offset:4px}
    .repairs aside{border-top:1px solid #bd9ca8;margin:42px 0;padding-bottom:24px;border-bottom:1px solid #bd9ca8}
    .repairs aside a{display:block;padding:8px 0}
    .repairs .choices,.repairs .actions{display:flex;gap:12px;flex-wrap:wrap;margin:24px 0}
    .repairs button{background:transparent;color:#58243c;border:1px solid #692c49;padding:12px 20px;font-weight:600;border-radius:5px;min-height:48px}
    .repairs button[aria-pressed=true],.repairs .actions button:first-child{background:#58243c;color:white}
    .repairs .pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:20px;margin:24px 0}
    .repairs fieldset{border:1px solid #b595a3;padding:12px 22px 22px;background:white;min-width:0}
    .repairs legend{font-size:22px;padding:0 8px}
    .repairs label{display:block;margin-bottom:12px;font-size:16px}
    .repairs input[type=text]{display:block;width:100%;background:white;color:#352733;padding:10px;border-radius:4px;border:1px solid #866375;font-size:18px}
    .repairs .warning{display:block;color:#9b2038}
    .repairs strong{overflow-wrap:anywhere}
    .repairs [role=status]{padding:18px 22px;background:#f5e8e4;color:#58243c;font-weight:600}
    .repairs .check{display:flex;gap:14px;align-items:center;padding:10px 0;border-bottom:1px solid #dccac8;cursor:pointer}
    .repairs input[type=checkbox]{appearance:auto;accent-color:#692c49;flex:0 0 24px;width:24px;height:24px}
    @media print{
      #__next>:not(.repairs),.repairs aside,.repairs .actions,.repairs .choices button[aria-pressed=false],.repairs a,.repairs .intro{display:none!important}
      .repairs{padding:0;color:black;background:white;font-size:10pt;line-height:1.25}
      .repairs h1{font-size:19pt!important}.repairs h2{font-size:14pt;margin:12px 0 4px}
      .repairs p,.repairs .choices,.repairs .pair{margin:6px 0}.repairs .pair{grid-template-columns:1fr 1fr}
      .repairs fieldset,.repairs input[type=text],.repairs .check,.repairs [role=status],.repairs button{font-size:10pt;padding:4px;min-height:0}
      .repairs label{font-size:10pt;margin-bottom:4px}
    }`}</style>
    </main>
  )
}
