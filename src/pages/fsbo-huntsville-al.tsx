import Link from 'next/link'
import { MetaSEO } from '@/common'

export default function OwnerSale(){
return <main style={{maxWidth:760,margin:'auto',padding:'48px 24px',lineHeight:1.8,color:'#352a33',background:'white'}}>
<MetaSEO canonicalPath="/fsbo-huntsville-al" title="For Sale by Owner in Huntsville, AL | Becca Travis" description="Compare your estimated proceeds, showing schedule and move date before selling a Huntsville home yourself." image="/images/home-inspiration/living-room-fireplace.webp" alt="Living room with fireplace" />
<h1>For sale by owner in Huntsville, AL</h1>
<p>Thinking of selling your home yourself? Start with the amount you need to walk away with and the date you need to move.</p>
<h2>Compare what you would keep</h2>
<p>Write down two likely sale prices, one for a sale you manage and one for a listed sale. Use recent closed sales nearby with similar square footage, condition and lot size. Subtract your payoff, repairs, buyer credits, closing expenses and any agreed fees from each price.</p>
<p>For example, an offer of $405,000 with a $9,000 buyer credit leaves $396,000 before other expenses. A $400,000 offer without that credit leaves $4,000 more if the other terms match.</p>
<p><Link href="/move-tools#seller">Compare two offers after costs</Link> · <Link href="/move-tools#transfer">Plan a sale before a transfer</Link></p>
<h2>What happens if your move comes first?</h2>
<p>Decide who will handle showings, inspections and access for repairs after you leave. Add another month of carrying costs to your comparison and see whether that changes your choice.</p>
<p><Link href="/listing-planner">Make a selling plan</Link> or <Link href="/contact-us?intent=seller">ask Becca for a comparison</Link>. Start with your neighborhood, approximate size and move date.</p>
<p>Becca Travis · Associate Broker · Coldwell Banker First · <a href="tel:+12563189066">256-318-9066</a></p>
</main>}
