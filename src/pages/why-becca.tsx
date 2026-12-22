import Link from 'next/link'
import type { NextPage } from 'next'
import { MetaSEO } from '@/common'
import { Awards, Hero, History, WhiteGlove } from '@/layout/why-becca/sections'
import { ClientTestimonials, LastCall } from '@/shared'

const Home: NextPage = () => {
  return (
    <main>
      <MetaSEO
        canonicalPath="/why-becca"
        title="Meet Becca Travis | Huntsville Real Estate"
        description="Learn about Becca Travis, her real estate experience, and her approach to serving North Alabama clients."
        image="/sharing-cards/og-why-becca.jpg"
        alt="From finding your dream home to negotiating terms on your behalf."
      />

      <Hero />
      <section style={{maxWidth:800,padding:28,margin:'auto',lineHeight:1.8}}>
<h2>How I work with you</h2><p>I’m Becca Travis, an Alabama Associate Broker with Coldwell Banker First. I work in English and Brazilian Portuguese and speak conversational Spanish.</p>
<p>Buying? I start with your move date and monthly budget. We’ll compare routes and recent sales before we tour. If you’re selling, I’ll walk you through what each offer leaves you after credits and expenses.</p>
<p><Link href="/jetplex-and-redstone-relocation">Plan a scouting trip</Link> · <Link href="/agenciamento/alabama" lang="pt-BR">Comprar no Alabama</Link> · <Link href="/listing-planner">Prepare to sell</Link> · <a href="https://arec.alabama.gov/apps/LicenseSearch/Home/Details/131571">Verify my license</a> · <a href="https://www.linkedin.com/in/beccatravis/">LinkedIn</a></p></section>
      <p style={{textAlign:'center',padding:20,color:'#532340',background:'white'}}><a href="/becca-travis.json" download>Download my public professional profile (JSON)</a> · <a href="/llms-full.txt">Plain-text relocation guide</a></p>
      <History />
      <Awards />
      <WhiteGlove />
      <ClientTestimonials />
      <LastCall />
    </main>
  )
}

export default Home
