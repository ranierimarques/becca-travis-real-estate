import type { NextPage } from 'next'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { MetaSEO } from '@/common'
import {
  AboutHuntsville,
  Achievements,
  BuyerPaths,
  NewToMarket,
  OurCommunities,
  Services,
} from '@/layout/index/sections'
import * as S from '@/layout/index/sections/hero/hero.styles'
import { SearchInput } from '@/shared'
import { ClientTestimonials, LastCall } from '@/shared'
import { Section } from '@/template'

const Page: NextPage = () => {
  return (
    <main className="btHome">
      <MetaSEO
        canonicalPath="/"
        title="Huntsville Real Estate | Becca Travis"
        description="Buy or sell in Huntsville, Madison and North Alabama with Becca Travis, Coldwell Banker First. Relocation help in English and Brazilian Portuguese."
        image="/images/home-inspiration/living-room-fireplace.webp"
        alt="Bright living room with a fireplace and windows"
      />

      <Head>
        <meta
          name="google-site-verification"
          content="LdrlW2m5LKDD_313c6UalaCVi1j7bLChpbzTAzUHPQ8"
        />
      </Head>
      <Section padding="7" direction="vertical">
        <S.Title>
          Which Huntsville home <br />
          fits your workday?
        </S.Title>
        <SearchInput navigate />
        <S.HelperText>
          Compare two homes, from the morning drive to the monthly payment. I can help in
          English or Portuguese.
        </S.HelperText>
        <S.ImageWrapper>
          <Image
            src="/huntsville-park.webp"
            alt="Downtown Huntsville beside Big Spring Park"
            fill
            priority
            quality={65}
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: '50% 35%' }}
          />
          <S.ImageOverlay />
        </S.ImageWrapper>
        <S.ArrowDown />
      </Section>
      <style jsx global>{`
        .btHome h1 {
          font-size: clamp(25px, 7.8vw, 40px) !important;
        }
        .btHome > p a,
        .btHome > nav a {
          color: #692c49;
          text-underline-offset: 4px;
        }
        .btHome > nav a:hover {
          color: #58243c;
        }
      `}</style>
      <p
        style={{
          padding: '24px',
          textAlign: 'center',
          lineHeight: 2,
          color: '#52213a',
          background: '#fff5ef',
        }}
      >
        Moving for <Link href="/jetplex-and-redstone-relocation">Redstone Arsenal</Link>{' '}
        or <Link href="/cummings-research-park">Cummings Research Park</Link>? Selling on
        your own?{' '}
        <Link href="/fsbo-huntsville-al">
          See what a listed sale would need to bring.
        </Link>
      </p>
      <nav
        aria-label="Get started"
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 18,
          padding: '16px 20px',
          color: '#632045',
          background: 'white',
        }}
      >
        <Link
          style={{ textDecoration: 'underline', padding: 10 }}
          href="/move-tools#compare"
        >
          Compare two homes
        </Link>
        <Link style={{ textDecoration: 'underline', padding: 10 }} href="/consult">
          Request a 15-minute call
        </Link>
        <Link
          style={{ textDecoration: 'underline', padding: 10 }}
          href="/consult?lang=pt"
          lang="pt-BR"
        >
          Falar em português
        </Link>
      </nav>
      <BuyerPaths />
      <Services />
      <div
        style={
          {
            contentVisibility: 'auto',
            containIntrinsicSize: 'auto 800px',
          } as React.CSSProperties
        }
      >
        <Achievements />
        <NewToMarket />
        <AboutHuntsville />
        <OurCommunities />
        <ClientTestimonials />
        <LastCall />
      </div>
    </main>
  )
}

export default Page
