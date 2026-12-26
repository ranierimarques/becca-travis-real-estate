import Link from 'next/link'
import { MetaSEO } from '@/common'

export default function AccessibilityStatement() {
  return (
    <main>
      <MetaSEO
        canonicalPath="/accessibility-statement"
        title="Accessibility Statement | Becca Travis"
        description="Get help using a home search, reading a guide or completing a form. Contact Becca Travis by email, phone or relay to request an accessible format."
        image="/apple-touch-icon.png"
        alt="Becca Travis logo"
      />
      <article>
        <h1>Accessibility statement</h1>
        <p className="lead">
          If a page, form or worksheet is hard to use, you can ask me for the information
          in another format or get help with the next step.
        </p>
        <div className="contact">
          <p>
            Email <a href="mailto:becca@beccatravis.com">becca@beccatravis.com</a> or call{' '}
            <a href="tel:+12563189066">256-318-9066</a>.
          </p>
          <p>
            In the U.S., you can dial <a href="tel:711">711</a> for relay service and give
            the operator my phone number. You can also use your preferred relay service.
          </p>
        </div>
        <h2>What would help you?</h2>
        <p>
          You can ask for a written description of a photo, a guide in plain text or help
          using a search tool. If you can, include the page link, the step that was
          difficult and how you would like me to reply. Please leave out passwords,
          medical records and financial documents.
        </p>
        <h2>How I approach accessibility</h2>
        <p>
          My goal is to make the site usable with a keyboard, a screen reader or enlarged
          text. I use the{' '}
          <a href="https://www.w3.org/TR/WCAG22/">
            Web Content Accessibility Guidelines (WCAG) 2.2, Level AA
          </a>{' '}
          as a guide for improvements. I welcome feedback about any barrier you encounter,
          including on an outside site linked from a guide.
        </p>
        <p className="related">
          For a copyright concern, see the{' '}
          <Link href="/dmca">copyright notice and reporting instructions</Link>.
        </p>
      </article>
      <style jsx>{`
        article {
          max-width: 49rem;
          margin: 0 auto;
          padding: clamp(2rem, 6vw, 4.5rem) clamp(1.1rem, 5vw, 2.5rem) 5rem;
          color: #342e35;
          font-size: 1.0625rem;
          line-height: 1.75;
          overflow-wrap: anywhere;
        }
        h1,
        h2 {
          color: #58243c;
          font: 400 clamp(1.56rem, 7.7vw, 2.75rem) / 1.15 Georgia, serif;
          letter-spacing: -0.025em;
        }
        h2 {
          margin-top: 2rem;
          font-size: clamp(1.35rem, 4vw, 1.8rem);
        }
        p {
          margin-top: 0.85rem;
        }
        .lead {
          font-size: 1.16rem;
        }
        .contact,
        .related {
          border-top: 1px solid #d8c3c7;
          margin-top: 1.75rem;
          padding-top: 0.55rem;
        }
        .contact {
          border-bottom: 1px solid #d8c3c7;
          padding-bottom: 1.35rem;
        }
        .related {
          padding-top: 1.35rem;
        }
        article :global(a) {
          color: #70234b;
          text-decoration: underline;
          text-underline-offset: 0.18em;
        }
      `}</style>
    </main>
  )
}
