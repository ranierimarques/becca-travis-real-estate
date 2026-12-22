import type { NextPage } from 'next'
import Link from 'next/link'
import Head from 'next/head'
import { MetaSEO } from '@/common'
import { ListingPlanner } from '@/layout/listing-planner'
import { listingPlannerFaq } from '@/layout/listing-planner/listing-planner-content'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://beccatravis.com/#website',
      url: 'https://beccatravis.com',
      name: 'Becca Travis Real Estate',
      inLanguage: 'en-US',
      publisher: { '@id': 'https://beccatravis.com/#becca-travis' },
    },
    {
      '@type': 'Person',
      '@id': 'https://beccatravis.com/#becca-travis',
      name: 'Becca Travis',
      jobTitle: 'Associate Broker',
      url: 'https://beccatravis.com',
      identifier: {
        '@type': 'PropertyValue',
        name: 'Alabama real estate license',
        value: '000126941-1',
        url: 'https://arec.alabama.gov/apps/LicenseSearch/Home/Details/131571',
      },
      sameAs: [
        'https://www.facebook.com/beccatravisrealestate/',
        'https://www.instagram.com/beccatravisrealestate/',
        'https://www.linkedin.com/in/beccatravis/',
      ],
    },
    {
      '@type': 'WebPage',
      '@id': 'https://beccatravis.com/listing-planner#page',
      url: 'https://beccatravis.com/listing-planner',
      name: 'Home Selling Planner and Listing Description | Becca Travis',
      description:
        'Organize your home details, see what to verify, preview listing copy, and print a seller preparation checklist.',
      inLanguage: 'en-US',
      isPartOf: { '@id': 'https://beccatravis.com/#website' },
      mainEntity: { '@id': 'https://beccatravis.com/listing-planner#app' },
      primaryImageOfPage: {
        '@id': 'https://beccatravis.com/listing-planner#primary-image',
      },
      breadcrumb: { '@id': 'https://beccatravis.com/listing-planner#breadcrumb' },
    },
    {
      '@type': 'ImageObject',
      '@id': 'https://beccatravis.com/listing-planner#primary-image',
      contentUrl:
        'https://beccatravis.com/images/home-inspiration/living-room-fireplace.webp',
      url: 'https://beccatravis.com/images/home-inspiration/living-room-fireplace.webp',
      width: 1600,
      height: 1066,
      caption: 'A bright living room with a fireplace and windows.',
      representativeOfPage: true,
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://beccatravis.com/listing-planner#app',
      name: 'Home Selling Planner',
      url: 'https://beccatravis.com/listing-planner',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web browser',
      browserRequirements: 'JavaScript and local browser storage',
      description:
        'A private worksheet that organizes homeowner supplied property facts, a listing description preview, and a preparation checklist.',
      featureList: [
        'Listing description preview from entered facts',
        'Property details to verify',
        'Wording review',
        'Printable preparation checklist',
        'Private browser storage',
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: { '@id': 'https://beccatravis.com/#becca-travis' },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://beccatravis.com/listing-planner#faq',
      mainEntity: listingPlannerFaq.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://beccatravis.com/listing-planner#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://beccatravis.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Home selling planner',
          item: 'https://beccatravis.com/listing-planner',
        },
      ],
    },
  ],
}

const Page: NextPage = () => {
  return (
    <>
      <MetaSEO
        canonicalPath="/listing-planner"
        title="Home Selling Planner and Listing Description | Becca Travis"
        description="Organize your home details, see what to verify, preview listing copy, and print a preparation checklist. No contact details required."
        image="/images/home-inspiration/living-room-fireplace.webp"
        alt="Bright living room with a fireplace and windows"
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <ListingPlanner />
      <section aria-label="Seller resources" style={{padding:28,lineHeight:1.8,textAlign:'center',color:'#532340',background:'#fff5ef'}}>
        <h2>How do I choose an agent for a high-end home in Huntsville?</h2>
        <div style={{maxWidth:720,margin:'18px auto',textAlign:'left'}}>
          <p>Ask each agent to show you three closed sales they considered and one they ruled out. If a view, workshop or renovation is driving the price, ask what a buyer actually paid for something similar.</p>
          <p>Ask to see the photography plan, how private showings will work and what changes if the first two weekends bring traffic but no offers. Compare the estimated amount you keep under each plan.</p>
          <h3>What sellers described</h3>
          <p>A returning seller described help with staging, photos and comparable sales. Another described setting the pace for a family home sale. Read the September 11, 2022 and August 7, 2021 seller accounts in <a style={{textDecoration:'underline'}} href="https://www.homes.com/real-estate-agents/becca-travis/0ybs8m2/#:~:text=Becca%20was%20our%20realtor">Becca’s Google reviews published on Homes.com</a>.</p>
          <p><Link style={{textDecoration:'underline'}} href="/fsbo-huntsville-al">Check your break-even price</Link></p>
        </div>
        <p style={{textDecoration:'underline'}}><Link href="/move-tools#seller">Compare offers after expenses</Link> · <Link href="/consult?intent=equity">Request an equity review</Link> · <a href="https://www.zillow.com/profile/beccatravis256">Read client reviews and see sales on Zillow</a></p>
      </section>
    </>
  )
}

export default Page
