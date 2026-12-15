import { useState } from 'react'
import Section from './Section'
import Eyebrow from './Eyebrow'
import Reveal from './Reveal'
import Icon from './Icon'
import styles from './FabworksCode.module.css'

// Our title sponsor's code, made obvious. Since December 2026 FRC5805 is not a
// discount: the buyer pays the normal price and Fabworks donates a percentage of
// the order to the team. The wording below is the sentence Fabworks asked us to
// use; do not paraphrase it into a saving. The band links to /fabworks/. The code
// is real text (crawlable, selectable) with one-tap copy layered on top.
const CODE = 'FRC5805'

// `eyebrow` and `id` let the Sponsor page reuse the band with its own introduction.
export default function FabworksCode({ eyebrow = 'Our sponsor · Fabworks', id = 'fabworks' }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    const done = () => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(CODE).then(done, done)
    else done()
  }

  return (
    <Section id={id}>
      <Reveal className={styles.band} y={28}>
        <span className={styles.field} aria-hidden="true" />

        <div className={styles.copyCol}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className={styles.heading}>
            Order from Fabworks, <span className={styles.gold}>fund Team 5805</span>
          </h2>
          <p className={`${styles.body} ${styles.pledge}`}>
            Use code FRC5805 at checkout. Fabworks will donate a percentage of all orders using this
            code to our team.
          </p>
          <p className={styles.body}>
            <strong>Fabworks</strong> makes instant-quote laser-cut and bent sheet-metal parts. Ordering
            parts at work? Enter the code on each order so it counts.
          </p>
        </div>

        <div className={styles.actionCol}>
          <button type="button" className={styles.codeBtn} onClick={copy} aria-label={`Copy Fabworks code ${CODE}`}>
            <span className={styles.codeLabel}>Code at checkout</span>
            <span className={styles.codeVal}>{CODE}</span>
            <span className={styles.codeHint}>
              <Icon name={copied ? 'check' : 'external'} size={13} />
              {copied ? 'Copied' : 'Tap to copy'}
            </span>
          </button>

          <div className={styles.links}>
            <a
              className={`btn btn--gold ${styles.shop}`}
              href="https://www.fabworks.com/"
              target="_blank"
              rel="noopener"
            >
              Shop Fabworks <Icon name="arrowRight" className="arrow" />
            </a>
            {/* A real (non-hash) URL: the dedicated, indexable page. */}
            <a className={styles.more} href="/fabworks/">
              How the code works
              <Icon name="arrowRight" size={14} />
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
