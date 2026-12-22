import Link from 'next/link'
import type { NextPage } from 'next'
import { MetaSEO } from '@/common'
import {
  AboutHuntsville,
  Achievements,
  BuyerPaths,
  Hero,
  NewToMarket,
  OurCommunities,
  Services,
} from '@/layout/index/sections'
import { ClientTestimonials, LastCall } from '@/shared'

const Page: NextPage = () => {
  return (
    <main>
      <MetaSEO
        canonicalPath="/"
        title="Huntsville Real Estate | Becca Travis"
        description="Buy or sell in Huntsville, Madison and North Alabama with Becca Travis, Coldwell Banker First. Relocation help in English and Brazilian Portuguese."
        image="/images/home-inspiration/living-room-fireplace.webp"
        alt="Bright living room with a fireplace and windows"
      />

      <Hero />
      <p style={{padding:'24px',textAlign:'center',lineHeight:2,color:'#52213a',background:'#fff5ef'}}>Moving to Huntsville for work? <Link href="/jetplex-and-redstone-relocation">Compare commutes</Link> or <a href="tel:+12563189066">call Becca at 256-318-9066</a>. Selling on your own? <Link href="/fsbo-huntsville-al">Compare your options</Link>.</p>
      <nav aria-label="Get started" style={{display:'flex',justifyContent:'center',flexWrap:'wrap',gap:18,padding:'16px 20px',color:'#632045',background:'white'}}>
        <Link style={{textDecoration:'underline',padding:10}} href="/move-tools#compare">Compare two homes</Link>
        <Link style={{textDecoration:'underline',padding:10}} href="/consult">Request a 15-minute call</Link>
        <Link style={{textDecoration:'underline',padding:10}} href="/consult?lang=pt" lang="pt-BR">Falar em português</Link>
      </nav>
      <BuyerPaths />
      <Services />
      <Achievements />
      <NewToMarket />
      <AboutHuntsville />
      <OurCommunities />
      <ClientTestimonials />
      <LastCall />
    </main>
  )
}

export default Page
