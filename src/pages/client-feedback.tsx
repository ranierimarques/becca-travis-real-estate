import Link from 'next/link'
import { MetaSEO } from '@/common'

export default function Guide() {
  return (
    <main className="btGuide">
      <MetaSEO
        canonicalPath="/client-feedback"
        title="How did your move go? | Becca Travis"
        description="Leave a Google review, share private feedback or propose a client story about working with Becca Travis in Huntsville."
        image="/huntsville-park.webp"
        alt="Park in Huntsville, Alabama"
      />
      <article>
        <h1>How did your move go?</h1>

        <p>
          What made your move easier? Where could I have helped sooner? I welcome honest
          feedback about working with me, including anything you would change.
        </p>
        <p>
          <a className="action" href="https://g.page/r/CbE3bUURuuDkEBM/review">
            Write a public Google review
          </a>
        </p>
        <p>
          Reviews are optional. Please leave out addresses, financial details and other
          people’s names.
        </p>
        <h2>Prefer a private conversation?</h2>
        <p>
          <Link href="/consult?intent=callback">Request a private call</Link> or call me
          directly. You can do this whether or not you review your experience.
        </p>
        <h2>Help someone facing a similar choice</h2>
        <p>
          <Link href="/consult?intent=story">Send a story for consideration</Link>. I’ll
          share the proposed wording with you and wait for separate written approval
          before publishing it.
        </p>
        <p>
          <a href="https://www.homes.com/real-estate-agents/becca-travis/0ybs8m2/">
            Read client reviews on Homes.com
          </a>
        </p>
        <p>
          Becca Travis · Coldwell Banker First ·{' '}
          <a href="tel:+12563189066">256-318-9066</a>
        </p>
      </article>
      <style>{`
.btGuide{background:#fcf8f5;color:#422333;line-height:1.65;padding:clamp(145px,16vw,195px) 6% 110px;font-size:18px}
.btGuide article{max-width:740px;margin:auto}
.btGuide h1,.btGuide h2{line-height:1.16;letter-spacing:-.025em}
.btGuide h1{font-size:clamp(2rem,5vw,3.6rem)}
.btGuide h2{font-size:clamp(1.45rem,3vw,2rem);margin-top:2rem}
.btGuide p{margin:1.1rem 0}
.btGuide a,.btGuide summary{color:#75234d;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.btGuide details{padding:16px;background:white;border-radius:8px}
.btGuide video{width:100%;background:#321526;border-radius:12px}
.btGuide .action{display:inline-block;padding:14px 18px;background:#762954;color:white;border-radius:8px;text-decoration:none}
`}</style>
    </main>
  )
}
