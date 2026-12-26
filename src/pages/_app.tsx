import { Eyebrow as LegacyLabel0 } from '../components/shared/buyer-concierge/buyer-concierge.styles'
import { Eyebrow as LegacyLabel1 } from '../layout/agenciamento/nationwide-buyer/nationwide-buyer.styles'
import { Eyebrow as LegacyLabel2 } from '../layout/agenciamento/state-guide/state-guide.styles'
import { Eyebrow as LegacyLabel3 } from '../layout/areas/areas-page.styles'
import { Eyebrow as LegacyLabel4 } from '../layout/communities/sections/payment-estimator/payment-estimator.styles'
import { Eyebrow as LegacyLabel5 } from '../layout/homes/home-search-brief.styles'
import { Eyebrow as LegacyLabel6 } from '../layout/index/sections/buyer-paths/buyer-paths.styles'
import { Eyebrow as LegacyLabel7 } from '../resources/community-guides/madison.styles'
import { Eyebrow as LegacyLabel8 } from '../resources/community-guides/styles'
import { Hat as LegacyHat } from '../components/shared/hat/hat.styles'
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

const legacyLabels = [LegacyHat.selector,LegacyLabel0.selector,LegacyLabel1.selector,LegacyLabel2.selector,LegacyLabel3.selector,LegacyLabel4.selector,LegacyLabel5.selector,LegacyLabel6.selector,LegacyLabel7.selector,LegacyLabel8.selector,'.eyebrow','.kicker','.overline'].join(',')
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
            <Link href="/cummings-research-park">Research Park moves</Link>
            <Link href="/client-feedback">Client feedback</Link>
            <Link href="/consult">Request a call</Link>
            <Link href="/consult?intent=referral">Agent referrals</Link>
            <Link href="/consult?intent=equity">Equity review</Link>
            <Link href="/consult?intent=maintenance">Home reminders</Link>
          </>}
        </nav>
  )
}

// Keep page counts free of query strings, hashes, addresses and unknown paths.
const measuredPages = new Set([
  '/', '/why-becca', '/jetplex-and-redstone-relocation', '/cummings-research-park',
  '/fsbo-huntsville-al', '/listing-planner', '/move-tools', '/market-brief',
  '/areas', '/sell-with-us', '/consult', '/client-feedback', '/contact-us',
  '/agenciamento', '/blog', '/homes', '/home-repair-planner', '/planning-tools', '/free-property-evaluation'
])
function publicPageView(event: {type:'pageview';url:string}) {
  try {
    const url = new URL(event.url, window.location.origin)
    if (url.origin !== window.location.origin || !measuredPages.has(url.pathname)) return null
    return {type:event.type,url:url.origin + url.pathname}
  } catch {
    return null
  }
}

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter()
  const [queryClient] = useState(() => new QueryClient())
  const isPortugueseBuyerRoute = router.pathname.startsWith('/agenciamento')
  const isSellerRoute =
    router.pathname === '/home-repair-planner' || router.pathname === '/fsbo-huntsville-al' || router.pathname === '/listing-planner' || router.pathname === '/sell-with-us'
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
        if (new URLSearchParams(location.search).get('utm_campaign') === 'business_profile') sessionStorage.setItem('btProfile','google_business_profile')
      }
    } catch { /* Storage is optional. */ }
  }, [])
  globalStyles()

  return (
    <QueryClientProvider client={queryClient}>
      <Hydrate state={pageProps.dehydratedState}>
        <Head>
          <link rel="alternate" type="application/atom+xml" title="Huntsville market updates" href="/market.atom" />
          <link rel="describedby" type="application/ld+json" href="/becca-travis.json" />
          <link rel="help" type="text/plain" href="/llms.txt" />
          <script
            id="becca-professional-identity"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalIdentity) }}
          />
          {['/','/why-becca'].includes(router.pathname) && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(router.pathname==='/'?{'@context':'https://schema.org','@type':'WebSite','@id':'https://beccatravis.com/#website',url:'https://beccatravis.com/',name:'Becca Travis',alternateName:'Becca Travis Real Estate Group'}:{'@context':'https://schema.org','@type':'ProfilePage',mainEntity:{'@id':professionalIdentity['@id']}})}}/>}
        </Head>
        <style>{legacyLabels + "{display:none!important}"}</style>
        <style>{'.btSkip{position:fixed;top:0;left:0;z-index:99999;padding:16px;background:white;color:#632045;transform:translateY(-120%)}.btSkip:focus{transform:none}main p a{text-decoration:underline!important}:focus-visible{outline:3px solid #163e86!important;outline-offset:3px;box-shadow:0 0 0 3px white!important}'}</style>
        <a className="btSkip" href="#bt-start" onClick={event=>{
          const target=document.querySelector<HTMLElement>('main') || document.getElementById('bt-start')
          if(target){event.preventDefault(); target.tabIndex=-1;target.focus();target.scrollIntoView()}
        }}>{isPortugueseBuyerRoute?'Ir para o conteúdo':'Skip to main content'}</a>
        <div className="btBroker" lang="en">Coldwell Banker First</div>
        <style>{`
          .btBroker{font-family:Georgia,serif;font-weight:400;letter-spacing:-.035em;text-align:center;line-height:1.1;background:#fffaf6;color:#58243c;padding:14px 10px 16px;font-size:clamp(29px,10vw,64px);border-bottom:1px solid #ead8d6}
          @media(max-width:1023px){html{scroll-padding-top:86px}}
          @media(max-width:639px){main h1{font-size:clamp(27px,8.7vw,40px)!important;line-height:1.18!important}}
          @media(prefers-reduced-motion:reduce){html:focus-within{scroll-behavior:auto}*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
          @media print{.btBroker{font-size:22pt;padding:8pt 0}}
        `}</style>
        {isPortugueseBuyerRoute ? <AgenciamentoHeader /> : <Navbar />}
        <span id="bt-start" tabIndex={-1} />
        <Component {...pageProps} />
        <PlanningLinks />
        <style>{'@media print{.btPlanning{display:none!important}}.btPlanning{display:flex;justify-content:center;gap:12px 24px;flex-wrap:wrap;background:#fff6ef;padding:24px;color:#632045}.btPlanning a{color:inherit;text-decoration:underline;padding:9px 0;line-height:1.5}'}</style>
        {!isSellerRoute && !hasFocusedBuyerTools && !['/consult','/move-tools','/market-brief'].includes(router.pathname) && <BuyerConcierge />}
        <Analytics beforeSend={publicPageView} />
        {isPortugueseBuyerRoute ? <AgenciamentoFooter /> : <Footer />}
        {!isSellerRoute && process.env.NEXT_PUBLIC_AI_ASSISTANT_ENABLED === 'true' && (
          <AiAssistant />
        )}
        {process.env.NODE_ENV === 'development' && <DevTools />}
      </Hydrate>
    </QueryClientProvider>
  )
}

export default MyApp
