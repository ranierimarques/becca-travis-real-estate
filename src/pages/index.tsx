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
        title="Huntsville, AL Real Estate Agent | Becca Travis | English & Português"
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

        .btHome .agentGuide {
          max-width: 46rem;
          margin: auto;
          padding: 2rem clamp(12px, 4vw, 32px);
          color: #402235;
          background: white;
          line-height: 1.6;
          overflow-wrap: anywhere;
        }
        .btHome .agentGuide h2,
        .btHome .agentGuide caption {
          color: #632045;
          font-weight: 700;
          line-height: 1.25;
          text-align: left;
        }
        .btHome .agentGuide h2 {
          font-size: clamp(1.4rem, 4vw, 2rem);
        }
        .btHome .agentGuide p,
        .btHome .agentGuide div {
          margin: 1rem 0;
        }
        .btHome .agentGuide div {
          border-top: 1px solid #dac6d1;
          padding-top: 1.5rem;
        }
        .btHome .agentGuide a {
          color: #692c49;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .btHome .agentGuide table {
          width: 100%;
          border-collapse: collapse;
          font-variant-numeric: tabular-nums;
        }
        .btHome .agentGuide caption {
          padding: 1rem 0;
          font-size: 1.125rem;
        }
        .btHome .agentGuide th,
        .btHome .agentGuide td {
          padding: 0.6rem 0.25rem;
          border-bottom: 1px solid #dac6d1;
          text-align: right;
        }
        .btHome .agentGuide th:first-child {
          text-align: left;
          width: 40%;
        }
        .btHome .agentGuide thead,
        .btHome .agentGuide tbody tr:last-child {
          background: #fff5ef;
          font-weight: 700;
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
      <section className="agentGuide" aria-labelledby="choose-agent">
        <h2 id="choose-agent">How do I choose a real estate agent in Huntsville?</h2>
        <p>
          Ask each agent to walk you through a decision you face. Buying? Bring two homes
          and ask what could change your monthly costs, which property records to check
          and how each commute would fit your day. Selling? Ask for a written comparison
          of what you could keep at different prices and closing dates.
        </p>
        <p>
          <Link href="/north-alabama-property-research">Research a property</Link>
          {' · '}
          <Link href="/move-tools">Compare moving costs</Link>
        </p>
        <table>
          <caption>Which offer leaves you more? A hypothetical Huntsville sale</caption>
          <thead>
            <tr>
              <th scope="col">Offer terms</th>
              <th scope="col">Offer A</th>
              <th scope="col">Offer B</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Purchase price</th>
              <td>$405,000</td>
              <td>$400,000</td>
            </tr>
            <tr>
              <th scope="row">Seller credits</th>
              <td>$8,000</td>
              <td>$1,500</td>
            </tr>
            <tr>
              <th scope="row">Extra costs until closing</th>
              <td>$1,200</td>
              <td>$0</td>
            </tr>
            <tr>
              <th scope="row">Before shared expenses</th>
              <td>$395,800</td>
              <td>$398,500</td>
            </tr>
          </tbody>
        </table>
        <p>
          Offer B starts $5,000 lower but costs you $7,700 less. That leaves you
          <strong> $2,700 more</strong>. Compare financing, contingencies and the
          likelihood of closing before deciding.
        </p>
        <p>
          <Link href="/fsbo-huntsville-al">Compare your selling options</Link>
        </p>
        <div lang="pt-BR">
          <h2>Como escolher um corretor de imóveis em Huntsville?</h2>
          <p>
            Peça ao corretor que explique uma decisão que você precisa tomar. Para
            comprar, compare o custo mensal, os registros dos imóveis e o trajeto até o
            trabalho. Para vender, peça uma simulação por escrito com diferentes preços e
            datas de fechamento.
          </p>
          <p>
            No exemplo acima, a proposta A de US$ 405.000 deixa US$ 395.800 após descontar
            US$ 8.000 em créditos ao comprador e US$ 1.200 em despesas adicionais. A
            proposta B de US$ 400.000 deixa US$ 398.500 após o crédito de US$ 1.500. São{' '}
            <strong>US$ 2.700 a mais</strong> antes das despesas comuns às duas propostas.
            Compare também o financiamento, as condições da oferta e as chances de
            concluir a venda.
          </p>
          <Link href="/agenciamento">Atendimento em português</Link>
        </div>
      </section>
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
