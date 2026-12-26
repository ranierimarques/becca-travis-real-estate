import type { InferGetStaticPropsType } from 'next'
import { MetaSEO } from '@/common'
import { getTerms } from '@/services/terms/get-terms'
import { Terms } from '@/shared'
import type { Content, Textual } from '@/types/terms'

function heading(text: string): Content {
  return { type: 'heading-two', children: [{ text }] }
}

function paragraph(...children: Textual[]): Content {
  return { type: 'paragraph', children }
}

function contact(text: string, href: string): Textual {
  return { type: 'link', href, openInNewTab: false, children: [{ text }] }
}

const siteNotice: Content[] = [
  paragraph(
    {
      text: 'For a privacy question, a request about your information or a message sent by mistake, email ',
    },
    contact('becca@beccatravis.com', 'mailto:becca@beccatravis.com'),
    { text: ' or call ' },
    contact('256-318-9066', 'tel:+12563189066'),
    {
      text: '. The full notice below explains additional choices and how to exercise your rights.',
    }
  ),
  heading('How the consultation form works'),
  paragraph({
    text: 'When you submit a consultation request, Web3Forms sends Becca Travis the details you enter, your language choice, a request ID, the referral source and your consent information. Please leave out children’s details, financial documents and confidential work information.',
  }),
  paragraph({
    text: 'Choose a move countdown or seasonal reminders only if you want those emails. Reply STOP to end them. Sharing a story does not give permission to publish it.',
  }),
  heading('Your home services worksheet'),
  paragraph({
    text: 'The worksheet runs in your browser. It does not send your entries to Becca or to contractors. If you want an email reply from Becca, you can send a separate inquiry through Web3Forms. That request does not include your worksheet entries or go to contractors.',
  }),
  heading('Site visits and cookie choices'),
  paragraph({
    text: 'This site can remember how you first arrived in your browser’s session storage. For Vercel page counts, the site sends selected public page addresses without the query string or the part after the # sign.',
  }),
  paragraph({
    text: 'BeccaTravis.com has no cookie settings panel in its footer. You can manage cookies for this site in your browser. If you follow a link to another website, its privacy policy and any cookie controls there apply to that site. You can also contact Becca about your privacy choices.',
  }),
  heading('Full privacy notice'),
]

// Keep the CMS disclosures and rights intact. Qualify legacy instructions only
// where a linked site may offer controls that this site's footer does not have.
function scopeCookieInstructions(text: string) {
  return text
    .replace(/\u2060/g, '')
    .replace(
      'However, you can review and update your cookie preferences on our Websites as discussed above.',
      'On linked sites with cookie controls, you can review and update preferences there.'
    )
    .replace(
      'You can review and manage your preferences for targeting cookies and get information about to targeting cookies in use on one of our Websites by clicking “Cookie Settings” in the footer of our website.',
      'If another site offers “Cookie Settings” in its footer, use that control to review and manage targeting cookies on that site.'
    )
    .replace(
      'To review and update your preferences for most types of cookies (other than those that are necessary) for one of our Websites, Click “Cookie Preferences” link in the footer of that Website.',
      'On other sites that offer “Cookie Preferences” in the footer, you can use that link to review and update preferences for nonessential cookies.'
    )
    .replace(
      'You can also manage your preferences for targeting and other cookies on one of our Websites through the “Cookie Settings” link in the footer of the Website.',
      'Where another site offers “Cookie Settings” in its footer, you can also manage targeting and other cookies there.'
    )
    .replace(
      'You may also opt out of targeted advertising via on one of our Websites, by clicking the “Cookie Settings” link on our website and turning off targeting (advertising) cookies.',
      'On other sites with “Cookie Settings” that offer this choice, you may also opt out of targeted advertising by turning off targeting cookies.'
    )
}

export async function getStaticProps() {
  const data = await getTerms('privacy-notice')
  const raw = data.utils[0].content.raw
  // Text may be nested in CMS lists and tables. Preserve links, marks and structure.
  const disclosures: Content[] = JSON.parse(
    JSON.stringify(raw.children, (key, value) =>
      key === 'text' && typeof value === 'string' ? scopeCookieInstructions(value) : value
    )
  )
  raw.children = [...siteNotice, ...disclosures]
  return { props: { data } }
}

export default function PrivacyNotice({
  data,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <main>
      <MetaSEO
        canonicalPath="/privacy-notice"
        title="Privacy Notice | Becca Travis"
        description="See how Becca Travis handles consultation requests, worksheet entries, reminders and site visits. Find contact details and your privacy choices."
        image="/apple-touch-icon.png"
        alt="Becca Travis logo"
      />
      <article>
        <Terms terms={data} />
      </article>
      <style jsx>{`
        article {
          max-width: 53rem;
          margin: 0 auto;
          overflow-wrap: anywhere;
        }
        article :global(section) {
          padding-block: clamp(2rem, 6vw, 4.5rem);
        }
        article :global(h1),
        article :global(h2) {
          color: #58243c;
          font: 400 clamp(1.56rem, 7.7vw, 2.75rem) / 1.15 Georgia, serif;
          letter-spacing: -0.025em;
        }
        article :global(h2) {
          margin: 2rem 0 0.9rem;
          font-size: clamp(1.35rem, 4vw, 1.8rem);
        }
        article :global(h2:last-of-type) {
          border-top: 1px solid #d8c3c7;
          padding-top: 1.7rem;
        }
        article :global(p),
        article :global(li) {
          color: #342e35;
          font-size: 1rem;
          line-height: 1.75;
          max-width: 100%;
        }
        article :global(a) {
          color: #70234b;
          text-decoration: underline;
          text-underline-offset: 0.18em;
        }
        article :global(table) {
          width: 100%;
          table-layout: fixed;
          padding: 0;
        }
        article :global(tr) {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        article :global(th) {
          min-width: 0;
          padding: 0.75rem;
        }
        article :global(th p),
        article :global(th li) {
          font-size: 0.9375rem;
          line-height: 1.55;
        }
        @media (max-width: 32rem) {
          article :global(tr) {
            grid-template-columns: 1fr;
          }
          article :global(th) {
            padding: 0.75rem 0.6rem 0;
          }
        }
      `}</style>
    </main>
  )
}
