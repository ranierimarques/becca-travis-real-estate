import { MetaSEO } from '@/common'
import { HomeSearchBrief } from '@/layout/homes/home-search-brief'
import * as S from '@/resources/community-guides/styles'

export default function HomesPage() {
  return (
    <S.Page>
      <MetaSEO
        canonicalPath="/homes"
        title="Huntsville and Madison Home Search | Becca Travis"
        description="Request a personal home search in Huntsville or Madison, Alabama. Compare price, commute and must-haves with Becca Travis at Coldwell Banker First."
        image="/images/home-inspiration/living-room-fireplace.webp"
        alt="Bright living room with a fireplace and windows"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': 'https://beccatravis.com/homes#service',
            url: 'https://beccatravis.com/homes',
            name: 'Personal home search in North Alabama',
            provider: { '@id': 'https://beccatravis.com/#becca-travis' },
            areaServed: ['Huntsville, Alabama', 'Madison, Alabama'],
          }),
        }}
      />
      <S.Hero>
        <S.Wrap>
          <S.Title>Find a home in Huntsville or Madison</S.Title>
          <S.Intro>
            Becca Travis, Associate Broker at Coldwell Banker First, helps buyers compare
            North Alabama homes in English and Portuguese. Share your target area, move
            date and must-haves to request a personal search. This page does not display
            live listings.
          </S.Intro>
          <S.Action href="#buyer-brief">Build my home search brief</S.Action>
        </S.Wrap>
      </S.Hero>
      <S.Content id="buyer-brief">
        <S.Body>
          <h2>What should I put in my search request?</h2>
          <p>
            Try “Madison or west Huntsville, moving in June, up to $375,000, three
            bedrooms and a step-free entrance.” Add one feature you would trade for a
            shorter commute. Leave out financial documents and private workplace details.
          </p>
          <h2>Is a home I found still available?</h2>
          <p>
            Include its public listing link or MLS number. Ask for the current price,
            status and date checked before arranging a tour. A saved listing or a prior
            sale cannot confirm availability today.
          </p>
        </S.Body>
        <HomeSearchBrief />
        <S.Body>
          <h2>Still comparing where to live?</h2>
          <p>
            Use the North Alabama area guide to compare communities, commute questions and
            the details you want to verify before narrowing your search.
          </p>
          <S.Action href="/areas">Compare North Alabama areas</S.Action>
        </S.Body>
      </S.Content>
    </S.Page>
  )
}
