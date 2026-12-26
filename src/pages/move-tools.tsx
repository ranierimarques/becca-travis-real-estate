import Link from 'next/link'
import { FormEvent, useRef, useState } from 'react'
import { MetaSEO } from '@/common'

const relocation = '/contact-us?intent=relocation'
const seller = '/contact-us?intent=seller'
const key = 'bt-commute-v1'
const destinations = ['Cummings Research Park', 'Jetplex']
const topics = [
  ['compare', 'Two homes'],
  ['schools', 'School zones'],
  ['madison', 'Madison boundaries'],
  ['tour', 'Tour plans'],
  ['rent', 'Rent or buy'],
  ['builder', 'Builder offers'],
  ['seller', 'Seller proceeds'],
  ['transfer', 'Selling before a move'],
  ['glossary', 'English & português'],
  ['orientation', 'Employee handout'],
]
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const money = (x: number) => usd.format(x)

function payment(principal: number, rate: number) {
  const monthly = rate / 1200
  return monthly === 0
    ? principal / 360
    : (principal * monthly) / -Math.expm1(-360 * Math.log1p(monthly))
}

function printSection(id: string) {
  const root = document.documentElement
  root.setAttribute('data-move-print', id)
  const reset = () => root.removeAttribute('data-move-print')
  window.addEventListener('afterprint', reset, { once: true })
  window.print()
}

function Print({ section, label }: { section: string; label: string }) {
  return (
    <button type="button" onClick={() => printSection(section)}>
      Print {label}
    </button>
  )
}

function Comparison() {
  const ref = useRef<HTMLFormElement>(null)
  const [notice, report] = useState('')
  const [result, show] = useState('')
  function calculate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const minutes = (i: number, j: number) =>
      Number(data.get('route' + i + j)) * 2 * Number(data.get('days'))
    const lines = destinations.map((place, j) => {
      const a = minutes(0, j),
        b = minutes(1, j)
      return (
        place +
        ' — A ' +
        a +
        ' min, B ' +
        b +
        ' min. ' +
        (a === b
          ? 'Same travel time.'
          : 'Home ' +
            (a < b ? 'A' : 'B') +
            ' saves ' +
            Math.abs(a - b) +
            ' minutes per week.')
      )
    })
    show(lines.join(' '))
  }
  function manage(action: 'save' | 'restore' | 'remove') {
    const form = ref.current
    if (!form) return
    try {
      if (action === 'save') {
        if (!form.reportValidity()) return
        localStorage.setItem(key, JSON.stringify(Object.fromEntries(new FormData(form))))
        report('Comparison saved in this browser. Saving again replaces it.')
      } else if (action === 'remove') {
        localStorage.removeItem(key)
        form.reset()
        show('')
        report('Saved comparison and fields cleared.')
      } else {
        const saved = localStorage.getItem(key)
        if (!saved) {
          report('No comparison saved in this browser.')
          return
        }
        const data = JSON.parse(saved)
        form.querySelectorAll('input').forEach(input => {
          const value = data[input.name]
          input.value = typeof value === 'string' ? value.slice(0, 140) : ''
        })
        show('')
        report('Saved values restored. Select Compare travel time for the results.')
      }
    } catch {
      report('Browser storage unavailable. Print this comparison to keep a copy.')
    }
  }
  return (
    <section id="compare">
      <h2>Two homes, two commutes</h2>
      <p>
        Compare trips to Cummings Research Park and Jetplex at your normal start time.
        Enter one-way minutes for each route. This worksheet assumes the same trip home
        and compares two possible work locations separately.
      </p>
      <form
        ref={ref}
        onSubmit={calculate}
        onChange={() => {
          show('')
          report('')
        }}
        autoComplete="off"
      >
        <label>
          Days on site per week
          <input required name="days" type="number" min="1" max="7" defaultValue="5" />
        </label>
        <div className="pair">
          {['A', 'B'].map((home, i) => (
            <fieldset key={home}>
              <legend>Home {home}</legend>
              <label>
                Address or nickname
                <input name={'home' + i} maxLength={140} type="text" />
              </label>
              {destinations.map((place, j) => (
                <label key={place}>
                  {place} (minutes)
                  <input
                    required
                    min="0"
                    max="1440"
                    type="number"
                    name={'route' + i + j}
                  />
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        <button type="submit">Compare travel time</button>
        <p role="status">{result}</p>
        <p>
          Saving keeps these entries on this browser until you clear them or browser
          storage expires. Use nicknames on shared devices. The contact form does not
          receive your worksheet.
        </p>
        <button type="button" onClick={() => manage('save')}>
          Save on device
        </button>
        <button type="button" onClick={() => manage('restore')}>
          Restore saved
        </button>
        <button type="button" onClick={() => manage('remove')}>
          Clear saved and current entries
        </button>
        <p role="status">{notice}</p>
      </form>
      <Print section="compare" label="comparison" />
    </section>
  )
}

type Field = [string, number?, number?, number?]
function Worksheet({
  fields,
  action,
  compute,
}: {
  fields: Field[]
  action: string
  compute: (values: number[]) => string
}) {
  const [summary, update] = useState('')
  return (
    <form
      onChange={() => update('')}
      onSubmit={e => {
        e.preventDefault()
        const data = new FormData(e.currentTarget)
        update(compute(fields.map((_, i) => Number(data.get(String(i))))))
      }}
    >
      <div className="pair">
        {fields.map(([label, min = 0, max = 100000000, step = 0.01], i) => (
          <label key={label}>
            {label}
            <input
              required
              name={String(i)}
              type="number"
              min={min}
              max={max}
              step={step}
            />
          </label>
        ))}
      </div>
      <button type="submit">{action}</button>
      <p role="status">{summary}</p>
    </form>
  )
}

function buildOffer([price, discount, down, standard, lower, fees]: number[]) {
  if (price - discount <= down) return 'Enter a down payment below the discounted price.'
  if (lower > standard)
    return 'Check that the reduced rate is no higher than the standard rate.'
  const a = payment(price - discount - down, standard),
    b = payment(price - down, lower)
  const savings = a - b
  const months = savings > 0 ? Math.ceil(fees / savings) : 0
  const difference =
    savings > 0
      ? 'The rate offer saves ' +
        money(savings) +
        ' per month. ' +
        (months > 360
          ? 'Added fees exceed savings over the term.'
          : 'It covers added fees after ' + months + ' months.')
      : 'The price offer has an equal or lower payment.'
  return (
    'Monthly principal and interest with the price cut is ' +
    money(a) +
    '. With the lower rate it is ' +
    money(b) +
    '. ' +
    difference
  )
}

function rentCosts([months, rent, buy, moving, closing]: number[]) {
  const a = months * rent + moving,
    b = months * buy + closing
  return (
    'Rent first requires ' +
    money(a) +
    ' and buying now requires ' +
    money(b) +
    ' over ' +
    months +
    ' months. Cash outflow differs by ' +
    money(Math.abs(a - b)) +
    '.'
  )
}

function net([a, b, c, d, payoff]: number[]) {
  return (
    'Estimated proceeds from selling yourself are ' +
    money(a - c - payoff) +
    '. Estimated proceeds from listing are ' +
    money(b - d - payoff) +
    '. A negative amount indicates cash you may need to bring.'
  )
}

export default function MoveTools() {
  return (
    <main className="btMove">
      <MetaSEO
        canonicalPath="/move-tools"
        title="Huntsville relocation and home comparison tools | Becca Travis"
        description="Compare Huntsville commutes, school zones, home offers and selling expenses. Print a two-day tour plan or a bilingual closing guide."
        image="/images/home-inspiration/living-room-fireplace.webp"
        alt="Living room with fireplace"
      />
      <div className="intro">
        <h1>Which home fits your workday?</h1>
        <p>
          Send me two listing links and your move month. I’ll help compare travel, monthly
          costs and the questions to ask on a tour. Leave out confidential work details.
        </p>
        <Link href={relocation}>Ask Becca to compare two addresses</Link>
        <nav aria-label="Move worksheets">
          {topics.map(([id, label]) => (
            <a key={id} href={'#' + id}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <Comparison />
      <section id="schools">
        <h2>Check a school assignment by address</h2>
        <p>
          Use the street number, street name and unit in the district’s own lookup. Verify
          grade, school year and enrollment directly with the district before you rely on
          the result.
        </p>
        <p>
          <a href="https://www.huntsvillecityschools.org/page/enrollment">
            Huntsville City Schools
          </a>{' '}
          — choose City of HSV School Zone Locator.
        </p>
        <p>
          <a href="https://www.madisoncity.k12.al.us/school-zones-2">
            Madison City Schools
          </a>{' '}
          — choose School Locator. This page also links to Limestone County zoning.
        </p>
        <p>
          <a href="https://www.mcssk12.org/enrollment/school-zone">
            Madison County Schools
          </a>{' '}
          — open Interactive Maps, filter Map Layers by School and select Madison County
          School Zones.
        </p>
      </section>
      <section id="madison">
        <h2>Does a Madison mailing address mean Madison city limits?</h2>
        <p>
          <time dateTime="2026-12-26">December 26, 2026</time>
        </p>
        <p>
          No. In ZIP code 35756, the city on the envelope can differ from the city on the
          county tax record.{' '}
          <Link href="/areas/madison#school-zones">
            See how two Madison addresses can lead to different districts
          </Link>
          .
        </p>
        <ol>
          <li>
            Get the street address, county and parcel number from the listing agent. For a
            new build, ask for the assigned address.
          </li>
          <li>
            Use the county assessor links on the{' '}
            <a href="https://www.madisoncity.k12.al.us/school-zones-2">
              district’s address guide
            </a>
            . Match the lot and check the latest tax year. Look for the tax district in
            Madison County or the municipality in Limestone County.
          </li>
          <li>
            If the boundary is unclear, call{' '}
            <a href="https://www.madisonal.gov/m/faq?cat=14">Madison Engineering</a> at{' '}
            <a href="tel:+12567725629">256-772-5629</a>. Confirm schools and utilities
            separately and keep a dated copy of each response.
          </li>
        </ol>
      </section>
      <section id="tour">
        <h2>Two ways to tour Huntsville</h2>
        <div className="pair">
          <div>
            <h3>Weekday visit</h3>
            <p>
              <b>Morning</b> · Start at home A and time the commute to a public
              destination near work. Visit home B and check parking and entry access.
            </p>
            <p>
              <b>Afternoon</b> · Review utility estimates and parcel boundaries. Drive
              back to B at your usual departure time. Reverse the routes on day two.
            </p>
          </div>
          <div>
            <h3>Weekend visit</h3>
            <p>
              <b>Saturday</b> · Tour both homes in daylight. Note exterior maintenance,
              stairs, storage and nearby services. Leave time to walk the block.
            </p>
            <p>
              <b>Sunday</b> · Revisit your finalist and price the remaining repairs.
              Arrange a weekday commute check before relying on weekend traffic.
            </p>
          </div>
        </div>
        <p>
          Becca Travis · Coldwell Banker First ·{' '}
          <a href="tel:+12563189066">256-318-9066</a> ·{' '}
          <Link href={relocation}>Request a tour with your preferred dates</Link>
        </p>
        <Print section="tour" label="both tour plans" />
      </section>
      <section id="rent">
        <h2>Rent first or buy now?</h2>
        <p>
          Use the number of months until your transfer date is firm. Compare cash needed
          through that date. Include monthly taxes, insurance, dues and maintenance in
          ownership payments. Put any down payment in upfront cash. Enter zero where
          appropriate.
        </p>
        <Worksheet
          action="Compare cash needed"
          fields={[
            ['Months to compare', 1, 120, 1],
            ['Monthly rent and related costs ($)'],
            ['Monthly ownership payments ($)'],
            ['Upfront rental and moving cash ($)'],
            ['Upfront purchase and moving cash ($)'],
          ]}
          compute={rentCosts}
        />
        <p>
          Run it again with a later start date. This cash comparison includes principal
          payments and ignores equity, deposit returns, future purchases, resale and
          appreciation.
        </p>
      </section>
      <section id="builder">
        <h2>Builder price cut or permanent rate reduction?</h2>
        <p>
          Compare two 30-year fixed loans with the same down payment. Enter the price cut
          for offer A and any extra upfront fees for offer B. Use the interest rate, not
          APR. Temporary rate subsidies require a separate schedule.
        </p>
        <Worksheet
          action="Compare monthly payments"
          fields={[
            ['Original price ($)', 1],
            ['A · Price cut ($)'],
            ['Down payment ($)'],
            ['A · Standard annual rate (%)', 0, 100, 0.001],
            ['B · Reduced annual rate (%)', 0, 100, 0.001],
            ['B · Additional fees ($)'],
          ]}
          compute={buildOffer}
        />
        <p>
          This estimates payment savings only. The larger loan may leave a larger balance
          when you sell. Compare taxes, insurance, closing costs and remaining principal
          with your lender using the{' '}
          <a href="https://www.consumerfinance.gov/owning-a-home/compare/compare-loan-estimates/">
            CFPB guide to loan estimates
          </a>
          .
        </p>
      </section>
      <section id="seller">
        <h2>What would you keep from a sale?</h2>
        <p>
          For example, $405,000 less a $9,000 credit leaves $396,000 before other costs.
          Compare that with $400,000 and no credit. Include agreed fees, repairs, credits
          and other closing costs in each expense total. Enter your loan payoff
          separately.
        </p>
        <Worksheet
          action="Estimate proceeds"
          fields={[
            ['Owner sale price ($)'],
            ['Listed sale price ($)'],
            ['Owner sale expenses ($)'],
            ['Listed sale expenses ($)'],
            ['Total loan payoff ($)'],
          ]}
          compute={net}
        />
        <p>
          <Link href={seller}>Request a property-specific proceeds comparison</Link>
        </p>
      </section>
      <section id="transfer">
        <h2>When the transfer starts before closing</h2>
        <ol>
          <li>
            Work back from the first day you need housing. Ask your employer which moving
            costs require approval before booking.
          </li>
          <li>
            Get a payoff estimate and budget for one extra month of payments, utilities,
            insurance and upkeep if closing slips.
          </li>
          <li>
            Before you leave, name someone who can coordinate access for repairs. Check
            vacancy coverage with your insurer and remote signing options with the closing
            office.
          </li>
          <li>
            Agree on possession dates in writing and arrange a final walkthrough before
            handing over keys.
          </li>
        </ol>
        <Link href={seller}>Plan a sale around your move date</Link>
      </section>
      <section id="glossary">
        <h2>
          At the closing table · <span lang="pt-BR">Na assinatura da compra</span>
        </h2>
        <dl>
          {[
            ['Earnest money', 'Sinal dado com a proposta, conforme o contrato'],
            ['Appraisal', 'Avaliação do valor do imóvel'],
            ['Inspection', 'Inspeção das condições do imóvel'],
            ['Loan estimate', 'Estimativa dos custos do financiamento'],
            ['Closing disclosure', 'Demonstrativo final dos custos do financiamento'],
            [
              'Cash to close',
              'Valor que o comprador precisa levar para concluir a compra',
            ],
            ['Deed', 'Escritura de transferência do imóvel'],
          ].map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd lang="pt-BR">{value}</dd>
            </div>
          ))}
        </dl>
        <p lang="pt-BR">
          <Link href="/agenciamento/alabama">Planeje sua mudança para o Alabama</Link>
        </p>
        <Print section="glossary" label="bilingual guide" />
      </section>
      <section id="orientation">
        <h2>Welcome to Huntsville</h2>
        <h3>New employee orientation sheet</h3>
        <p>
          Before booking a trip, confirm your start date, temporary housing options and
          reimbursement deadlines with your employer.
        </p>
        <p>
          Choose two homes and test both routes during your work hours. Verify city
          boundaries, school assignments and utility providers using the property address.
        </p>
        <p>
          Compare upfront expenses and monthly payments. If the start date may shift,
          price an extra month of temporary housing and storage.
        </p>
        <p>
          Free worksheets · beccatravis.com/move-tools
          <br />
          Becca Travis · Associate Broker · Coldwell Banker First
          <br />
          English and Brazilian Portuguese · <a href="tel:+12563189066">256-318-9066</a>
        </p>
        <p>
          Independent real estate assistance. No government or employer affiliation.
          Please keep work assignments and access details private.
        </p>
        <Print section="orientation" label="orientation sheet" />
      </section>
      <style
        dangerouslySetInnerHTML={{
          __html: `
.btMove{max-width:970px;margin:auto;padding:clamp(18px,4vw,48px);color:#392532;line-height:1.7;background:white}
.btMove h1,.btMove h2,.btMove h3{line-height:1.2;margin:.6em 0}
.btMove h1{font-size:clamp(2rem,5vw,3.7rem)}
.btMove h2{font-size:clamp(1.5rem,4vw,2.1rem)}
.btMove p,.btMove li,.btMove label{margin:.7em 0}
.btMove ol{padding-left:1.45rem}.btMove li{list-style:decimal}
.btMove a{color:#76224f;text-decoration:underline;text-underline-offset:.2em}
.btMove nav{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:24px}
.btMove nav a{padding:8px 0}
.btMove .intro{padding:clamp(16px,4vw,38px);background:#fff2e8;border-top:5px solid #9a3b68}
.btMove section{padding:32px 0;border-bottom:1px solid #d7c2cb;scroll-margin-top:110px}
.btMove .pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px}
.btMove fieldset{min-width:0;padding:1rem;border:1px solid #8c6779;margin:8px 0}
.btMove legend,.btMove dt,.btMove label{display:block;font-weight:600}
.btMove dt{margin-top:1em}
.btMove input{display:block;width:100%;padding:10px;border:1px solid #755568;border-radius:4px;font-weight:400;color:#392532;background:white;margin-top:6px}
.btMove button{padding:11px 18px;border-radius:5px;color:white;background:#79234e;margin:6px 10px 6px 0}
.btMove [role=status]:not(:empty){background:#fff2e8;padding:1rem;font-weight:600}
@media(max-width:640px){.btMove .pair{grid-template-columns:1fr}}
@media print{html[data-move-print] #__next>:not(.btMove),html[data-move-print] .btMove>.intro,.btMove button,html[data-move-print] .btMove>section{display:none!important}
html[data-move-print=orientation] .btMove #orientation,html[data-move-print=glossary] .btMove #glossary,html[data-move-print=tour] .btMove #tour,html[data-move-print=compare] .btMove #compare{display:block!important}
.btMove,.btMove section{padding:0;border:0}.btMove{font-size:11pt}}
`,
        }}
      />
    </main>
  )
}
