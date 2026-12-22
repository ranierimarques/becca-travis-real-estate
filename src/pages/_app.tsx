import type { AppProps } from 'next/app'
import dynamic from 'next/dynamic'
import Head from 'next/head'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Hydrate, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Analytics } from '@vercel/analytics/react'
import { DevTools, Footer, Navbar } from '@/common'
import { AgenciamentoFooter, AgenciamentoHeader } from '@/layout/agenciamento/chrome'
import { globalStyles } from '@/styles/global'

const BuyerConcierge = dynamic(
  () =>
    import('../components/shared/buyer-concierge/buyer-concierge').then(
      module => module.BuyerConcierge
    ),
  { ssr: false }
)

const AiAssistant = dynamic(
  () =>
    import('../components/shared/ai-assistant/ai-assistant').then(
      module => module.AiAssistant
    ),
  { ssr: false }
)

const professionalIdentity = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://beccatravis.com/#becca-travis',
  name: 'Becca Travis',
  url: 'https://beccatravis.com',
  jobTitle: 'Associate Broker',
  telephone: '+12563189066',
  email: 'becca@beccatravis.com',
  sameAs:['https://www.linkedin.com/in/beccatravis/','https://www.instagram.com/beccatravisrealestate/'],
  knowsLanguage: ['English','Portuguese'],
  worksFor: {
    '@id': 'https://beccatravis.com/#brokerage',
    address: {'@type':'PostalAddress',streetAddress:'2410 L & N Drive, Suite C',addressLocality:'Huntsville',addressRegion:'AL',postalCode:'35801',addressCountry:'US'},
    '@type': 'RealEstateAgent',
    name: 'Coldwell Banker First',
  },
  identifier: {
    '@type': 'PropertyValue',
    name: 'Alabama real estate license',
    value: '000126941-1',
    url: 'https://arec.alabama.gov/apps/LicenseSearch/Home/Details/131571',
  },
}

function PlanningLinks(){
  const router=useRouter()
  const isPortugueseBuyerRoute = router.pathname.startsWith('/agenciamento')
  const neighborhood=router.pathname.startsWith('/areas') || router.pathname.startsWith('/communities')
  const west=router.asPath.split(/[?#]/)[0].endsWith('/madison') || router.asPath.includes('/village-of-providence')
  return (
        <nav aria-label={isPortugueseBuyerRoute?'Planejamento':'Move planning'} className="btPlanning">
          {isPortugueseBuyerRoute ? <>
            <Link href="/consult?lang=pt" lang="pt-BR">Agendar uma conversa</Link>
            <Link href="/move-tools#glossary" lang="pt-BR">Glossário bilíngue</Link>
          </> : <>
            {neighborhood && <Link href={west?'/move-tools#compare':'/jetplex-and-redstone-relocation#explore'}>{west?'Research Park and Jetplex commutes':'Compare work destinations'}</Link>}
            <Link href="/move-tools">Moving worksheets</Link>
            <Link href="/market-brief">Market data</Link>
            <Link href="/consult">Request a call</Link>
            <Link href="/consult?intent=referral">Agent referrals</Link>
            <Link href="/consult?intent=equity">Equity review</Link>
            <Link href="/consult?intent=maintenance">Home reminders</Link>
          </>}
        </nav>
  )
}

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter()
  const [queryClient] = useState(() => new QueryClient())
  const isPortugueseBuyerRoute = router.pathname.startsWith('/agenciamento')
  const isSellerRoute =
    router.pathname === '/listing-planner' || router.pathname === '/sell-with-us'
  const hasFocusedBuyerTools =
    router.pathname === '/areas' ||
    router.pathname === '/planning-tools' ||
    router.pathname === '/north-alabama-property-research'
  useEffect(() => {
    try {
      if (!sessionStorage.getItem('btFirstSource')) {
        const tag = new URLSearchParams(location.search).get('utm_source') || ''
        const source = /^[a-z0-9_.-]{1,64}$/i.test(tag) ? tag : document.referrer ? new URL(document.referrer).hostname : 'direct'
        sessionStorage.setItem('btFirstSource',source.toLowerCase())
      }
    } catch { /* Storage is optional. */ }
  }, [])
  globalStyles()

  return (
    <QueryClientProvider client={queryClient}>
      <Hydrate state={pageProps.dehydratedState}>
        <Head>
          <script
            id="becca-professional-identity"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalIdentity) }}
          />
          {['/','/why-becca'].includes(router.pathname) && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(router.pathname==='/'?{'@context':'https://schema.org','@type':'WebSite','@id':'https://beccatravis.com/#website',url:'https://beccatravis.com/',name:'Becca Travis',alternateName:'Becca Travis Real Estate Group'}:{'@context':'https://schema.org','@type':'ProfilePage',mainEntity:{'@id':professionalIdentity['@id']}})}}/>}
        </Head>
        <style>{'.btSkip{position:fixed;top:0;left:0;z-index:99999;padding:16px;background:white;color:#632045;transform:translateY(-120%)}.btSkip:focus{transform:none}main p a{text-decoration:underline!important}:focus-visible{outline:3px solid #163e86!important;outline-offset:3px;box-shadow:0 0 0 3px white!important}'}</style>
        <a className="btSkip" href="#bt-start" onClick={event=>{
          const target=document.querySelector<HTMLElement>('main') || document.getElementById('bt-start')
          if(target){event.preventDefault(); target.tabIndex=-1;target.focus();target.scrollIntoView()}
        }}>{isPortugueseBuyerRoute?'Ir para o conteúdo':'Skip to main content'}</a>
        {isPortugueseBuyerRoute ? <AgenciamentoHeader /> : <Navbar />}
        <span id="bt-start" tabIndex={-1} />
        <Component {...pageProps} />
        <PlanningLinks />
        <style>{'@media print{.btPlanning{display:none!important}}.btPlanning{display:flex;justify-content:center;gap:12px 24px;flex-wrap:wrap;background:#fff6ef;padding:24px;color:#632045}.btPlanning a{color:inherit;text-decoration:underline;padding:9px 0;line-height:1.5}'}</style>
        {!isSellerRoute && !hasFocusedBuyerTools && !['/consult','/move-tools','/market-brief'].includes(router.pathname) && <BuyerConcierge />}
        <Analytics />
        {isPortugueseBuyerRoute ? <AgenciamentoFooter /> : <Footer />}
        {!isSellerRoute && process.env.NEXT_PUBLIC_AI_ASSISTANT_ENABLED === 'true' && (
          <AiAssistant />
        )}
        {process.env.NEXT_PUBLIC_VERCEL_ENV !== 'production' && <DevTools />}
      </Hydrate>
    </QueryClientProvider>
  )
}

export default MyApp
