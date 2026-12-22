import Link from 'next/link'
import type { NextPage } from 'next'
import { MetaSEO } from '@/common'
import { Hero } from '@/layout/contact-us/sections'

const Home: NextPage = () => {
  return (
    <main>
      <MetaSEO
        canonicalPath="/contact-us"
        title="Contact Becca Travis | Huntsville Real Estate"
        description="Contact Becca Travis Real Estate with questions about buying or selling a home in North Alabama."
        image="/sharing-cards/og-contact-us.jpg"
        alt="Contact Becca Travis today and start with the best REALTOR®."
      />

      <Hero />
      <p style={{padding:28,textAlign:'center',background:'#fff5ef',color:'#572342',lineHeight:2}}><Link href="/consult?intent=callback">Request a callback</Link> · <Link href="/consult?lang=pt" lang="pt-BR">Prefiro falar em português</Link> · <Link href="/consult?intent=qa">Relocation Q&amp;A</Link></p>
    </main>
  )
}

export default Home
