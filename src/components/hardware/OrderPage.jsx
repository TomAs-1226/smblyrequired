import { useMemo, useState } from 'react'
import { boards, boardById, hardware, orderSteps } from '../../data/boards'
import { StagePill, money } from './BoardLineup'
import cat from '../Catalyst.module.css'
import hw from './Hardware.module.css'

// #/pcbs/order (and #/pcbs/order/<id>, which starts with one of that board): pick boards, say who you are,
// and the page writes the order as an email to the team. The site is static and takes no payment, so
// nothing typed here is sent or stored anywhere but in that email, which the buyer sends themselves.

const MAX = 20

function Arrow() {
  return <i className={cat.btnIcon} aria-hidden="true">↗</i>
}

function Stepper({ value, onChange, label }) {
  return (
    <span className={hw.stepper}>
      <button type="button" onClick={() => onChange(Math.max(0, value - 1))} disabled={value === 0} aria-label={`One fewer ${label}`}>−</button>
      <output aria-live="polite" aria-label={`${label} quantity`}>{value}</output>
      <button type="button" onClick={() => onChange(Math.min(MAX, value + 1))} disabled={value === MAX} aria-label={`One more ${label}`}>+</button>
    </span>
  )
}

export default function OrderPage({ pick }) {
  const first = boardById(pick)
  const [qty, setQty] = useState(() => Object.fromEntries(boards.map((b) => [b.id, first && b.id === first.id ? 1 : 0])))
  const [build, setBuild] = useState('quark')
  const [who, setWho] = useState({ name: '', email: '', team: '', org: '', ship: '', notes: '' })
  const [tried, setTried] = useState(false)
  const [copied, setCopied] = useState(false)

  const lines = boards.filter((b) => qty[b.id] > 0).map((b) => {
    const variant = b.builds ? b.builds.find((x) => x.id === build) : null
    return { b, n: qty[b.id], label: variant ? variant.name : b.name.replace('Catalyst ', ''), full: variant ? `Catalyst ${variant.name}` : b.name }
  })
  const priced = lines.filter((l) => l.b.price)
  const reserved = lines.filter((l) => !l.b.price)
  const subtotal = priced.reduce((s, l) => s + l.b.price * l.n, 0)

  const missing = []
  if (!lines.length) missing.push('at least one board')
  if (!who.name.trim()) missing.push('your name')
  if (!/^\S+@\S+\.\S+$/.test(who.email.trim())) missing.push('an email address we can reply to')
  if (!who.ship.trim()) missing.push('where it ships')

  const body = useMemo(() => {
    const out = ['Order for Catalyst boards', '']
    for (const l of lines) {
      out.push(`${l.n} × ${l.full}${l.b.price ? ` at ${money(l.b.price)} = ${money(l.b.price * l.n)}` : ' (reservation, price not set yet)'}`)
    }
    if (priced.length) out.push('', `Subtotal for priced boards: ${money(subtotal)} before shipping`)
    out.push('', `Name: ${who.name.trim()}`, `Email: ${who.email.trim()}`)
    if (who.team.trim()) out.push(`FRC team: ${who.team.trim()}`)
    if (who.org.trim()) out.push(`School or organization: ${who.org.trim()}`)
    out.push(`Ships to: ${who.ship.trim()}`)
    if (who.notes.trim()) out.push('', who.notes.trim())
    out.push('', 'Sent from frc5805.com/#/pcbs/order')
    return out.join('\n')
  }, [lines, priced.length, subtotal, who])

  const subject = `Catalyst boards order: ${lines.map((l) => `${l.n} ${l.label}`).join(', ') || 'boards'}${who.team.trim() ? ` (team ${who.team.trim()})` : ''}`
  const mailto = `mailto:${hardware.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const send = (e) => {
    if (missing.length) {
      e.preventDefault()
      setTried(true)
    }
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${hardware.email}\nSubject: ${subject}\n\n${body}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* No clipboard: the summary is on screen to copy by hand. */
    }
  }
  const field = (k) => ({ value: who[k], onChange: (e) => setWho({ ...who, [k]: e.target.value }) })

  return (
    <div className={cat.page}>
      <a className={hw.back} href="#/pcbs"><span aria-hidden="true">←</span> All boards</a>

      <header className={hw.orderHead}>
        <p className={cat.kicker}><b>Catalyst hardware</b> · order</p>
        <h1 className={hw.h1}>Order Catalyst boards.</h1>
        <p className={cat.lede}>Choose your boards and fill in your details. The form opens an email to the team with your order, and we reply with availability, the total with shipping, and how to pay. Nothing is charged on this site.</p>
        <p className={cat.note}>All three boards are open source, so you can also have them made yourself. We sell them for teams that don’t have the money or the tools to do that, for less than ordering one yourself.</p>
        <ol className={hw.miniSteps}>
          {orderSteps.map((s, i) => <li key={s.t}><span>{i + 1}</span>{s.t}</li>)}
        </ol>
      </header>

      <div className={hw.orderGrid}>
        <div className={hw.orderMain}>
          <section aria-labelledby="ord-boards">
            <h2 id="ord-boards" className={hw.formHead}>Boards</h2>
            <ul className={hw.pickList}>
              {boards.map((b) => (
                <li key={b.id} className={`${cat.card} ${hw.pick}`} data-on={qty[b.id] > 0 || undefined}>
                  <div className={`${cat.cardCore} ${hw.pickCore}`}>
                    <img className={hw.pickArt} src={b.shots[0].src} alt="" width={b.shots[0].w} height={b.shots[0].h} loading="lazy" decoding="async" />
                    <div className={hw.pickInfo}>
                      <a className={hw.pickName} href={`#/pcbs/${b.id}`}>{b.name}</a>
                      <span className={hw.pickRole}>{b.role}</span>
                      <span className={hw.pickMeta}>
                        <StagePill board={b} />
                        <span>{b.price ? `${money(b.price)} ${b.priceNote}` : b.priceNote}</span>
                      </span>
                      {b.builds && (
                        <span className={`${cat.switch} ${hw.pickBuild}`} role="radiogroup" aria-label="Quark build">
                          {b.builds.map((x) => (
                            <button key={x.id} type="button" role="radio" aria-checked={build === x.id} className={cat.switchBtn}
                              onClick={() => setBuild(x.id)}>
                              {x.name}
                            </button>
                          ))}
                        </span>
                      )}
                    </div>
                    <Stepper value={qty[b.id]} label={b.name} onChange={(n) => setQty({ ...qty, [b.id]: n })} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="ord-you">
            <h2 id="ord-you" className={hw.formHead}>You</h2>
            <div className={hw.fields}>
              <label className={hw.field}>
                <span>Name</span>
                <input type="text" autoComplete="name" required {...field('name')} />
              </label>
              <label className={hw.field}>
                <span>Email</span>
                <input type="email" autoComplete="email" required {...field('email')} />
              </label>
              <label className={hw.field}>
                <span>FRC team number <em>optional</em></span>
                <input type="text" inputMode="numeric" {...field('team')} />
              </label>
              <label className={hw.field}>
                <span>School or organization <em>optional</em></span>
                <input type="text" autoComplete="organization" {...field('org')} />
              </label>
              <label className={`${hw.field} ${hw.wide}`}>
                <span>Ships to</span>
                <input type="text" placeholder="City, state or province, country" {...field('ship')} />
              </label>
              <label className={`${hw.field} ${hw.wide}`}>
                <span>Anything else <em>optional</em></span>
                <textarea rows={3} placeholder="When you need them by, questions about your robot" {...field('notes')} />
              </label>
            </div>
          </section>
        </div>

        <aside className={`${cat.card} ${hw.summary}`} aria-labelledby="ord-sum">
          <div className={`${cat.cardCore} ${hw.summaryCore}`}>
            <h2 id="ord-sum" className={hw.formHead}>Your order</h2>
            {lines.length ? (
              <ul className={hw.sumLines}>
                {lines.map((l) => (
                  <li key={l.b.id}>
                    <span>{l.n} × {l.full}</span>
                    <b>{l.b.price ? money(l.b.price * l.n) : 'Reserve'}</b>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={cat.note}>No boards yet. Add one on the left.</p>
            )}
            {priced.length > 0 && (
              <p className={hw.sumTotal}><span>Subtotal</span><b>{money(subtotal)}</b></p>
            )}
            <p className={cat.fine}>
              {reserved.length ? 'Reserved boards have no price yet; we will tell you it before you pay anything. ' : ''}
              Shipping, and any tax, come in our reply.
            </p>
            <a className={`${cat.btn} ${hw.sendBtn}`} href={mailto} onClick={send} aria-describedby="ord-hint">
              Write the order email <Arrow />
            </a>
            <button type="button" className={hw.copyOrder} onClick={copy}>
              <span aria-live="polite">{copied ? 'Copied' : 'Copy the order instead'}</span>
            </button>
            <p id="ord-hint" className={hw.hint} data-warn={(tried && missing.length > 0) || undefined} role={tried && missing.length ? 'alert' : undefined}>
              {missing.length ? `Still needed: ${missing.join(', ')}.` : `Opens your email app, addressed to ${hardware.email}.`}
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
