import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { MetaSEO } from '@/common'
import * as S from '@/resources/community-guides/madison.styles'

const contactHref = '/contact-us?intent=area-help&area=Madison'
const schoolZones = 'https://www.madisoncity.k12.al.us/school-zones-2'
const description =
  'Compare Madison, Alabama homes by street address. Check city limits and school zones in two counties, then plan a visit to downtown Madison and Toyota Field.'

const places = [
  {
    number: '01',
    title: 'Historic Madison Station',
    text: 'Start on Main Street near Wall Triana Highway. The city traces this historic district to the original rail stop. Walk the blocks, then notice how the surrounding residential streets change as you leave downtown.',
    source:
      'https://www.madisonal.gov/DocumentCenter/View/10200/Madison-Station---2017?bidId=',
    sourceLabel: 'City history',
  },
  {
    number: '02',
    title: 'Parks and trails',
    text: 'Dublin Park has a paved walking trail and recreation facilities. For a different outing, Rainbow Mountain Preserve has rocky trails and the Balance Rock formation. Check conditions and access before you go.',
    source: 'https://www.madisonal.gov/facilities/Facility/Details/352',
    sourceLabel: 'Dublin Park',
    secondSource:
      'https://landtrustnal.org/explore-our-lands/preserves-north-alabama/rainbow-mountain-preserve/',
    secondSourceLabel: 'Rainbow Mountain',
  },
  {
    number: '03',
    title: 'A local calendar',
    text: 'The Madison Street Festival fills historic downtown with arts, food and exhibits. The Madison City Farmers Market is a producer only market. Check each organizer for its current calendar before planning a visit.',
    source: 'https://madisonstreetfestival.org/',
    sourceLabel: 'Street Festival',
    secondSource: 'https://madisoncityfarmersmarket.com/index.html',
    secondSourceLabel: 'Farmers Market',
  },
] as const

const searchAreas = [
  {
    title: 'Downtown and established streets',
    text: 'Ask what the owners renovated, where you can park and whether historic district rules apply to the changes you have in mind.',
    source:
      'https://www.madisonal.gov/DocumentCenter/View/10223/HistoricMadisonStationGuidelines',
    sourceLabel: 'Historic district guidance',
  },
  {
    title: 'Clift Farm and Highway 72',
    text: 'Clift Farm combines homes with shopping and dining on land once used as a farm. Compare the specific home, association documents and the roads you would use most often.',
    source: 'https://cliftfarm.com/explore',
    sourceLabel: 'Clift Farm overview',
  },
  {
    title: 'Town Madison and Toyota Field',
    text: 'Town Madison is a developing district around Toyota Field. Visit on a regular day and an event day to compare traffic, parking and the feel of the exact block.',
    source: 'https://www.madisonal.gov/1153/Town-Madison-Toyota-Field',
    sourceLabel: 'City district overview',
  },
] as const

const buyerChecks = [
  {
    title: 'Confirm the address',
    text: 'Match the street number and lot to the county record. If a new address is missing, ask the builder for the assigned address and parcel number.',
    source: '/move-tools#madison',
    sourceLabel: 'Check Madison city limits',
  },
  {
    title: 'Test your real route',
    text: 'Try both drives on similar weekdays. Include the turn out of the neighborhood and a stop you make on the way home.',
    source: '/move-tools#compare',
    sourceLabel: 'Compare two commutes',
  },
  {
    title: 'Read the property documents',
    text: 'Compare condition, lot details, utility providers, association fees and rules for the actual home before you decide.',
  },
] as const

export default function MadisonAreaPage() {
  return (
    <S.Page>
      <MetaSEO
        canonicalPath="/areas/madison"
        title="Madison, Alabama Home Search and Local Guide | Becca Travis"
        description={description}
        image="/images/areas/madison-station-2024.jpg"
        alt="Historic downtown Madison, Alabama storefronts"
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              name: 'Madison, Alabama Home Search and Local Guide',
              url: 'https://beccatravis.com/areas/madison',
              description,
              about: {
                '@type': 'Place',
                name: 'Madison, Alabama',
              },
            }),
          }}
        />
      </Head>

      <S.Hero>
        <S.HeroInner>
          <S.HeroCopy>
            <S.Eyebrow>Madison, Alabama area guide</S.Eyebrow>
            <S.Title>See Madison beyond the listing photos.</S.Title>
            <S.Lede>
              Two listings can say Madison and fall in different school systems. I’ll show
              you where to check each address and what to look for on a drive from
              historic downtown to Town Madison.
            </S.Lede>
            <S.HeroActions>
              <S.PrimaryAction href={contactHref}>
                Request a Madison shortlist
              </S.PrimaryAction>
              <S.TextAction href="#school-zones">Check a school zone</S.TextAction>
            </S.HeroActions>
          </S.HeroCopy>
          <S.HeroPhoto>
            <S.HeroImage>
              <Image
                src="/images/areas/madison-station-2024.jpg"
                alt="Storefronts along a street in historic downtown Madison, Alabama"
                fill
                priority
                sizes="(max-width: 860px) 100vw, 48vw"
              />
            </S.HeroImage>
            <figcaption>
              Historic downtown Madison. Photo by{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Madison_Alabama_Downtown_2024.jpg">
                Republic of Selmaria
              </a>
              , resized.{' '}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY SA 4.0</a>.
            </figcaption>
          </S.HeroPhoto>
        </S.HeroInner>
      </S.Hero>

      <S.JumpNav aria-label="Madison guide sections">
        <S.JumpInner>
          <a href="#school-zones">School zones</a>
          <a href="#explore">Explore Madison</a>
          <a href="#home-search">Compare areas</a>
          <a href="#buyer-checklist">Buyer checklist</a>
          <a href="#questions">Questions</a>
        </S.JumpInner>
      </S.JumpNav>

      <S.Section id="school-zones">
        <S.SectionTop>
          <S.SectionTitle>Which school system serves each home?</S.SectionTitle>
          <S.SectionIntro>
            Imagine two listings in Madison, AL 35756. Both homes are in Limestone County.
            Open each property’s latest county tax record and look for the municipality
            code. Here’s how one digit can change which district you call.
          </S.SectionIntro>
        </S.SectionTop>
        <S.FaqGrid>
          <S.FaqItem>
            <h3>Home A · Limestone County 07</h3>
            <p>
              The county record shows Huntsville. Start with{' '}
              <a href="https://www.huntsvillecityschools.org/page/enrollment">
                Huntsville City Schools
              </a>{' '}
              to look up the school for this address.
            </p>
          </S.FaqItem>
          <S.FaqItem>
            <h3>Home B · Limestone County 09</h3>
            <p>
              The record shows Madison city limits. Open{' '}
              <a href={schoolZones}>Madison City Schools</a> and choose School Locator to
              check this address.
            </p>
          </S.FaqItem>
          <S.FaqItem>
            <h3>What if the record says Madison County?</h3>
            <p>
              Use the Madison County rows in the{' '}
              <a href={schoolZones}>district’s county tax table</a>. Tax district 05 means
              Madison city limits and 08 means Triana. Both point to Madison City Schools.
            </p>
          </S.FaqItem>
          <S.FaqItem>
            <h3>Which school would my child attend?</h3>
            <p>
              The code tells you which system to ask. Use the{' '}
              <Link href="/move-tools#schools">school zone lookup for that district</Link>
              , then ask the district to confirm the exact address, grade and school year
              before you rely on the result.
            </p>
          </S.FaqItem>
        </S.FaqGrid>
        <S.HeroActions>
          <S.PrimaryAction href={contactHref}>Ask me about two listings</S.PrimaryAction>
          <S.TextAction href="/move-tools#madison">Find the county records</S.TextAction>
        </S.HeroActions>
      </S.Section>

      <S.Section id="explore" css={{ paddingTop: 0, '@bp2': { paddingTop: 0 } }}>
        <S.SectionTop>
          <S.SectionEyebrow>Get a feel for the place</S.SectionEyebrow>
          <S.SectionTitle>Three good starting points</S.SectionTitle>
          <S.SectionIntro>
            Pick a stop you’d visit often. Try the drive there from each home and see how
            the trip fits into your day.
          </S.SectionIntro>
        </S.SectionTop>
        <S.PlaceGrid>
          {places.map(place => (
            <S.PlaceCard key={place.title}>
              <S.Number>{place.number}</S.Number>
              <h3>{place.title}</h3>
              <p>{place.text}</p>
              <S.SourceLine>
                <a href={place.source}>{place.sourceLabel}</a>
                {'secondSource' in place && (
                  <>
                    <span aria-hidden="true">·</span>
                    <a href={place.secondSource}>{place.secondSourceLabel}</a>
                  </>
                )}
              </S.SourceLine>
            </S.PlaceCard>
          ))}
        </S.PlaceGrid>
      </S.Section>

      <S.PhotoBand>
        <S.PhotoBandInner>
          <S.FieldPhoto>
            <S.FieldImage>
              <Image
                src="/images/areas/toyota-field-2025.jpg"
                alt="Rocket City Trash Pandas game at Toyota Field in Madison"
                fill
                sizes="(max-width: 860px) 100vw, 50vw"
              />
            </S.FieldImage>
            <figcaption>
              Toyota Field in 2025. Photo by{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Rocket_City_Trash_Pandas_vs_Chattanooga_Lookouts,_Madison_AL_June_2025.jpg">
                Paul Lowry
              </a>
              , resized.{' '}
              <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.
            </figcaption>
          </S.FieldPhoto>
          <S.PhotoBandCopy>
            <S.SectionEyebrow>Town Madison</S.SectionEyebrow>
            <S.SectionTitle>See the district on a game day.</S.SectionTitle>
            <p>
              Toyota Field is home to the Rocket City Trash Pandas. The surrounding Town
              Madison district is still developing, so a visit at different times can tell
              you more about parking, traffic and nearby activity than a map alone.
            </p>
            <a href="https://www.madisonal.gov/1153/Town-Madison-Toyota-Field">
              City of Madison district overview
            </a>
          </S.PhotoBandCopy>
        </S.PhotoBandInner>
      </S.PhotoBand>

      <S.Section id="home-search">
        <S.SectionTop>
          <S.SectionEyebrow>Where to look</S.SectionEyebrow>
          <S.SectionTitle>Compare the setting, then the home.</S.SectionTitle>
          <S.SectionIntro>
            These are three different starting points for a Madison area search. A name or
            ZIP code alone cannot tell you what applies to a particular property.
          </S.SectionIntro>
        </S.SectionTop>
        <S.AreaGrid>
          {searchAreas.map(area => (
            <S.AreaCard key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
              <a href={area.source}>{area.sourceLabel}</a>
            </S.AreaCard>
          ))}
        </S.AreaGrid>
      </S.Section>

      <S.ChecklistSection id="buyer-checklist">
        <S.ChecklistInner>
          <S.ChecklistHeader>
            <S.SectionEyebrow>Before you choose a home</S.SectionEyebrow>
            <S.SectionTitle>Three checks that make a search useful</S.SectionTitle>
            <p>
              Use these questions while comparing listings. Becca can help you organize
              the answers for the homes you actually want to see.
            </p>
            <S.PrimaryAction href={contactHref}>
              Ask Becca to compare Madison homes
            </S.PrimaryAction>
          </S.ChecklistHeader>
          <S.Checklist>
            {buyerChecks.map((check, index) => (
              <li key={check.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{check.title}</h3>
                  <p>{check.text}</p>
                  {'source' in check && <a href={check.source}>{check.sourceLabel}</a>}
                </div>
              </li>
            ))}
          </S.Checklist>
        </S.ChecklistInner>
      </S.ChecklistSection>

      <S.Section id="questions">
        <S.SectionTop>
          <S.SectionEyebrow>Quick answers</S.SectionEyebrow>
          <S.SectionTitle>Questions buyers ask about Madison</S.SectionTitle>
        </S.SectionTop>
        <S.FaqGrid>
          <S.FaqItem>
            <h3>Does a Madison address mean Madison City Schools?</h3>
            <p>
              No. Confirm the assigned district and school for the exact address using{' '}
              <a href={schoolZones}>Madison City Schools’ locator</a>. The district also
              links to county tax records for checking boundaries.
            </p>
          </S.FaqItem>
          <S.FaqItem>
            <h3>Is Clift Farm an active farm attraction?</h3>
            <p>
              <a href="https://cliftfarm.com/explore">Clift Farm describes itself</a> as a
              mixed use community built on former farmland, with residential and
              commercial areas. Check current businesses and amenities before visiting.
            </p>
          </S.FaqItem>
          <S.FaqItem>
            <h3>Where should I start if I like outdoor time?</h3>
            <p>
              Look at the{' '}
              <a href="https://www.madisonal.gov/681/Greenways-Trails">
                city’s greenways and trails
              </a>
              , Dublin Park and the{' '}
              <a href="https://landtrustnal.org/explore-our-lands/preserves-north-alabama/rainbow-mountain-preserve/">
                Rainbow Mountain trail map
              </a>
              . Compare trail access from each home rather than assuming every Madison
              address is equally close.
            </p>
          </S.FaqItem>
          <S.FaqItem>
            <h3>Can Becca help narrow my search?</h3>
            <p>
              Yes. Share your preferred home style, price range, timing and regular
              destinations, and Becca can help compare candidate properties and next
              steps.
            </p>
          </S.FaqItem>
        </S.FaqGrid>
        <S.EndAction>
          <div>
            <h2>Which Madison home should you tour first?</h2>
            <p>
              Send me two listing links and your move month. I’ll help you compare them.
            </p>
          </div>
          <S.PrimaryAction href={contactHref}>Compare homes with Becca</S.PrimaryAction>
        </S.EndAction>
      </S.Section>
    </S.Page>
  )
}
