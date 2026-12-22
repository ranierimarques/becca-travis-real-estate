import type { InferGetStaticPropsType, NextPage } from 'next'
import { MetaSEO } from '@/common'
import { getTerms } from '@/services/terms/get-terms'
import { Terms } from '@/shared'

const Page: NextPage<InferGetStaticPropsType<typeof getStaticProps>> = ({ data }) => {
  return (
    <main>
      <MetaSEO
        canonicalPath="/privacy-notice"
        title="Privacy Notice | Becca Travis"
        description="Privacy Notice | Becca Travis"
        image="/images/home-inspiration/living-room-fireplace.webp"
        alt="Bright living room with a fireplace and windows"
      />

      <Terms terms={data} />
      <section style={{maxWidth:780,margin:'0 auto',padding:'28px 6% 58px',lineHeight:1.65}}>
        <h2>How the consultation form works</h2>
        <p>Web3Forms delivers your request to Becca Travis. It includes the information you enter, your language choice, a request ID, referral source and consent details. The site can remember the source of your first visit in session storage.</p>
        <p>Choose a move countdown or seasonal reminders only if you want those emails. Reply STOP to end them. Submitting a story does not give permission to publish it.</p>
        <p>For the site’s Vercel page counts, we send only selected public page addresses without query strings or fragments. Separate services linked from this site may have their own policies.</p>
        <p>Please keep children’s details out of forms. To report information shared by mistake or ask about your data, call <a style={{textDecoration:'underline'}} href="tel:+12563189066">256-318-9066</a>.</p>
      </section>
    </main>
  )
}

export async function getStaticProps() {
  const data = await getTerms('privacy-notice')

  return {
    props: {
      data,
    },
  }
}

export default Page
