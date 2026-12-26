import Link from 'next/link'
import { MetaSEO } from '@/common'

const commons = 'https://commons.wikimedia.org/wiki/'
const licenses = 'https://creativecommons.org/licenses/'
const by4 = { name: 'CC BY 4.0', url: licenses + 'by/4.0/' }
const by2 = { name: 'CC BY 2.0', url: licenses + 'by/2.0/' }
const share4 = { name: 'CC BY-SA 4.0', url: licenses + 'by-sa/4.0/' }
const share3 = { name: 'CC BY-SA 3.0', url: licenses + 'by-sa/3.0/' }
const share2 = { name: 'CC BY-SA 2.0', url: licenses + 'by-sa/2.0/' }
const highsmith = 'https://www.loc.gov/pictures/collection/highsm/about.html'
const unsplash = { name: 'Unsplash License', url: 'https://unsplash.com/license' }
const chris = { name: 'Chris Pruitt', url: commons + 'User:Spyder_Monkey' }
const carol = { name: 'Carol M. Highsmith', url: highsmith }
const unedited = 'Original image, shown to fit the page.'
const resized = 'Resized and cropped to fit.'
const guide = ['Area directory', '/areas'] as const

type Photo = {
  id: string
  location: string
  title: string
  author?: { name: string; url?: string }
  source: string
  terms: { name: string; url: string }
  treatment: string
  pages: (readonly [string, string])[]
}

const photographs: Photo[] = [
  {
    id: 'big-spring-park',
    location: 'Big Spring Park',
    title: 'Big Spring Park',
    author: { name: 'BullDawg2021', url: commons + 'User:BullDawg2021' },
    source: commons + 'File:Big_Spring_Park.jpg',
    terms: by4,
    treatment:
      'Resized for the home page, area directory, blog and two-day tour plan. The two guides use the original image.',
    pages: [
      ['Home', '/'],
      ['Two-day tour', '/post/movingtohuntsville'],
      ['Blog', '/blog/1'],
      guide,
      ['Huntsville', '/communities/huntsville'],
      ['Downtown Huntsville', '/areas/downtown-huntsville'],
    ],
  },
  {
    id: 'hays',
    location: 'Hays Nature Preserve',
    title: 'Hays Nature Preserve – Flint River Greenway Bridge',
    author: { name: 'GranCavallo', url: commons + 'User:GranCavallo' },
    source: commons + 'File:Hays_Nature_Preserve_-_Flint_River_Greenway_Bridge.jpg',
    terms: share4,
    treatment:
      'Cropped for display. The bridge is in Huntsville and appears as a regional view in nearby guides.',
    pages: [
      guide,
      ['Hampton Cove', '/communities/hampton-cove'],
      ['Big Cove', '/areas/big-cove'],
      ['McMullen Cove', '/areas/mcmullen-cove'],
      ['Owens Cross Roads', '/areas/owens-cross-roads'],
      ['Gurley', '/areas/gurley'],
    ],
  },
  {
    id: 'old-town',
    location: 'Old Town',
    title: '600s Holmes Ave Huntsville Oct 2011',
    author: chris,
    source: commons + 'File:600s_Holmes_Ave_Huntsville_Oct_2011.jpg',
    terms: share3,
    treatment: unedited,
    pages: [['Old Town', '/areas/old-town']],
  },
  {
    id: 'five-points',
    location: 'Five Points',
    title: '703 & 705 Ward Ave Huntsville Oct 2011',
    author: chris,
    source: commons + 'File:703_%26_705_Ward_Ave_Huntsville_Oct_2011.jpg',
    terms: share3,
    treatment: unedited,
    pages: [['Five Points', '/areas/five-points']],
  },
  {
    id: 'twickenham',
    location: 'Twickenham',
    title: 'Cox House, Huntsville, AL. Twickenham',
    author: { name: 'Voxinferior' },
    source: commons + 'File:Cox_House,_Huntsville,_AL._Twickenham.jpg',
    terms: share4,
    treatment: 'Original image in the guide. The directory crops its thumbnail to fit.',
    pages: [guide, ['Twickenham', '/areas/twickenham']],
  },
  {
    id: 'monte-sano',
    location: 'Monte Sano State Park',
    title: 'Monte Sano State Park Lodge Overlook',
    author: { name: 'AquilaMMXI' },
    source: commons + 'File:Monte_Sano_State_Park_Lodge_Overlook.jpg',
    terms: share4,
    treatment: unedited,
    pages: [['Monte Sano', '/areas/monte-sano']],
  },
  {
    id: 'madison',
    location: 'Downtown Madison',
    title: 'Madison Alabama Downtown 2024',
    author: { name: 'Republic of Selmaria', url: commons + 'User:Republic_of_Selmaria' },
    source: commons + 'File:Madison_Alabama_Downtown_2024.jpg',
    terms: share4,
    treatment: resized,
    pages: [guide, ['Madison', '/areas/madison']],
  },
  {
    id: 'toyota-field',
    location: 'Toyota Field',
    title: 'Rocket City Trash Pandas vs Chattanooga Lookouts, Madison AL June 2025',
    author: {
      name: 'Paul Lowry',
      url: 'https://www.flickr.com/photos/paul_lowry/54597016066/',
    },
    source:
      commons +
      'File:Rocket_City_Trash_Pandas_vs_Chattanooga_Lookouts,_Madison_AL_June_2025.jpg',
    terms: by2,
    treatment: resized,
    pages: [['Madison', '/areas/madison']],
  },
  {
    id: 'athens',
    location: 'Athens',
    title: 'Limestone County Courthouse, Athens, Alabama 01',
    author: carol,
    source: commons + 'File:Limestone_County_Courthouse,_Athens,_Alabama_01.jpg',
    terms: {
      name: 'Library of Congress · no known copyright restrictions',
      url: highsmith,
    },
    treatment:
      'The opening photograph is cropped to fit. The guide also shows the original image.',
    pages: [['Athens', '/communities/athens']],
  },
  {
    id: 'decatur',
    location: 'Decatur',
    title: 'Bank Street Decatur July 2010 01',
    author: chris,
    source: commons + 'File:Bank_Street_Decatur_July_2010_01.jpg',
    terms: share3,
    treatment:
      'The opening photograph is cropped to fit. The guide also shows the original image.',
    pages: [['Decatur', '/communities/decatur']],
  },
  {
    id: 'guntersville',
    location: 'Guntersville',
    title: 'Guntersville City and Lake',
    author: {
      name: 'formulanone',
      url: 'https://www.flickr.com/photos/formulanone/35108179154/',
    },
    source: commons + 'File:Guntersville_City_and_Lake_(35108179154).jpg',
    terms: share2,
    treatment: 'Original image in the guide. The directory crops its thumbnail to fit.',
    pages: [guide, ['Guntersville', '/areas/guntersville']],
  },
  {
    id: 'hartselle',
    location: 'Hartselle',
    title: '100s Main St Hartselle Feb 2012 01',
    author: chris,
    source: commons + 'File:100s_Main_St_Hartselle_Feb_2012_01.jpg',
    terms: share3,
    treatment: 'Original image in the guide. The directory crops its thumbnail to fit.',
    pages: [guide, ['Hartselle', '/areas/hartselle']],
  },
  {
    id: 'scottsboro',
    location: 'Scottsboro',
    title: 'Jackson County Courthouse, Scottsboro, Alabama',
    author: carol,
    source: commons + 'File:Jackson_County_Courthouse,_Scottsboro,_Alabama.jpg',
    terms: {
      name: 'Public domain · Library of Congress',
      url: 'https://www.loc.gov/pictures/item/2010639631/',
    },
    treatment: 'Original image in the guide. The directory crops its thumbnail to fit.',
    pages: [guide, ['Scottsboro', '/areas/scottsboro']],
  },
  {
    id: 'mural',
    location: 'Downtown Huntsville',
    title: 'Welcome to Huntsville mural on Unsplash',
    source: 'https://unsplash.com/pt-br/fotografias/6Qo5-GUXFqc',
    terms: unsplash,
    treatment: resized,
    pages: [guide],
  },
  {
    id: 'harvest',
    location: 'Wooded hills',
    title: 'Evening landscape on Unsplash',
    source: 'https://unsplash.com/pt-br/fotografias/uttvGsYg1DI',
    terms: unsplash,
    treatment: 'Illustrative landscape, cropped to fit. The location is unconfirmed.',
    pages: [['Harvest', '/communities/harvest']],
  },
  {
    id: 'meridianville',
    location: 'Trees and lawn',
    title: 'Open lawn on Unsplash',
    source: 'https://unsplash.com/pt-br/fotografias/w_k-BFRiqJ0',
    terms: unsplash,
    treatment: 'Illustrative landscape, cropped to fit. The location is unconfirmed.',
    pages: [['Meridianville', '/communities/meridianville']],
  },
]

export default function Photography() {
  return (
    <main className="photographs">
      <MetaSEO
        title="North Alabama Photography Credits | Becca Travis"
        description="Explore the sources and photographers behind the Huntsville, Madison and North Alabama community guides, with original images and license details."
        canonicalPath="/photography"
        image="/images/real/big-spring-park.webp"
        alt="The pond at Big Spring Park in downtown Huntsville"
      />
      <header>
        <h1>Photography</h1>
        <p>
          A ballgame at Toyota Field. A footbridge over the Flint River. These are a few
          of the places you’ll see in the <Link href="/areas">North Alabama guides</Link>.
          Follow a photograph’s title to see the source, or a place name to return to the
          guide.
        </p>
      </header>
      {photographs.map(photo => (
        <article key={photo.id} id={photo.id}>
          <h2>{photo.location}</h2>
          <div>
            <p>
              <a href={photo.source}>{photo.title}</a>
              {photo.author && (
                <>
                  {' '}
                  by <a href={photo.author.url ?? photo.source}>{photo.author.name}</a>
                </>
              )}
            </p>
            <p>
              <a href={photo.terms.url}>{photo.terms.name}</a>
              {' · '}
              {photo.treatment}
            </p>
            <ul aria-label={`Where to see the ${photo.location} photograph`}>
              {photo.pages.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
      <aside>
        <h2>About the photographs</h2>
        <p>
          The red bridge, fountain, wooded overlook and rocket exhibit in the{' '}
          <Link href="/communities/huntsville">Huntsville guide</Link> come from Becca
          Travis’s collection. Regional views show the place named in the caption. The
          same landscape can appear in several nearby guides.
        </p>
        <p>
          Each license applies to the photograph it accompanies. Adaptations of ShareAlike
          photographs are available under the same license as the original. These credits
          do not imply endorsement.
        </p>
      </aside>
      <style jsx>{`
        .photographs {
          max-width: 1056px;
          padding: clamp(36px, 7vw, 86px) clamp(20px, 5vw, 64px);
          margin: auto;
          color: #453c3f;
          font-size: 16px;
          line-height: 1.65;
          overflow-wrap: anywhere;
        }
        header {
          margin-bottom: clamp(36px, 5vw, 64px);
          max-width: 650px;
          font-size: clamp(17px, 2vw, 20px);
        }
        h1,
        h2 {
          font-weight: 400;
          color: #58243c;
          line-height: 1.2;
        }
        h1 {
          font-size: clamp(40px, 6vw, 72px);
          letter-spacing: -0.04em;
          margin-bottom: 20px;
        }
        h2 {
          font-size: clamp(22px, 3vw, 28px);
          letter-spacing: -0.015em;
        }
        article {
          scroll-margin-top: 72px;
          border-top: 1px solid #d5c4c7;
          padding: 28px 0;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
          gap: 32px;
        }
        article:target {
          border-color: #58243c;
        }
        a {
          color: #58243c;
          text-decoration: underline;
          text-underline-offset: 0.2em;
        }
        a:hover {
          text-decoration-thickness: 2px;
        }
        p + p {
          margin-top: 8px;
        }
        ul {
          display: flex;
          flex-wrap: wrap;
          gap: 0 18px;
          font-size: 14px;
          margin-top: 8px;
        }
        li a {
          display: inline-block;
          padding: 7px 0;
        }
        aside {
          border-top: 1px solid #d5c4c7;
          padding-top: 32px;
        }
        aside p {
          max-width: 70ch;
          margin-top: 14px;
        }
        @media (max-width: 650px) {
          article {
            grid-template-columns: minmax(0, 1fr);
            gap: 12px;
          }
        }
      `}</style>
    </main>
  )
}
