import Reveal from '../components/Reveal'
import BoardLineup, { StagePill, money } from '../components/hardware/BoardLineup'
import { scrollTo } from '../lib/smoothScroll'
import { boards, hardware, familyFeatures, wiring, orderSteps, boardFaq } from '../data/boards'
import cat from '../components/Catalyst.module.css'
import hw from '../components/hardware/Hardware.module.css'

// #/pcbs: the Catalyst boards as a family. What each is for, how they fit together, how to get one.
// Each board's own page (components/hardware/BoardPage.jsx) carries the 3D model and the full specs.

function Arrow() {
  return <i className={cat.btnIcon} aria-hidden="true">↗</i>
}

export default function PcbsPage() {
  const [arc] = boards
  const toFeatures = (e) => {
    e.preventDefault()
    scrollTo(document.getElementById('hw-features'))
  }
  return (
    <div className={cat.page}>
      <header className={hw.hero}>
        <div className={hw.heroCopy}>
          <p className={cat.kicker}><b>{hardware.name}</b> · Team 5805</p>
          <h1 className={hw.h1}>{hardware.title}</h1>
          <p className={cat.lede}>{hardware.lede}</p>
          <div className={hw.heroCta}>
            <a className={cat.btn} href="#/pcbs/order">Order boards <Arrow /></a>
            <a className={`${cat.btn} ${cat.quiet}`} href="#hw-features" onClick={toFeatures}>Features</a>
          </div>
        </div>

        {/* The family on one bench, each board drawn at its real size relative to the others. */}
        <ul className={hw.shelf} aria-label="The boards" style={{ '--cols': boards.map((b) => `${b.mm}fr`).join(' ') }}>
          {boards.map((b) => (
            <li key={b.id}>
              <a className={hw.shelfItem} href={`#/pcbs/${b.id}`}>
                <span className={hw.shelfArt}>
                  <img src={b.shots[0].src} alt="" width={b.shots[0].w} height={b.shots[0].h} decoding="async" />
                </span>
                <span className={hw.shelfCaption}>
                  <span className={hw.shelfName}>{b.name}</span>
                  <span className={hw.shelfRole}>{b.role}</span>
                  <span className={hw.shelfMeta}>
                    <StagePill board={b} />
                    <span>{b.price ? money(b.price) : 'Reserve'}</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </header>

      <section className={cat.block} aria-labelledby="hw-features">
        <div className={cat.blockHead}>
          <p className={cat.kicker}><b>Features</b></p>
          <h2 id="hw-features" className={cat.h2}>Built for FRC robots.</h2>
          <p className={cat.lede}>All three run on robot power and connect over Ethernet, CAN FD or USB.</p>
        </div>
        <Reveal>
          <ul className={hw.features}>
            {familyFeatures.map((f, i) => (
              <li key={f.t} className={hw.feature}>
                <span className={hw.featureNum}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className={hw.featureTitle}>{f.t}</h3>
                <p className={cat.note}>{f.d}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className={cat.block} aria-labelledby="hw-family">
        <div className={cat.blockHead}>
          <p className={cat.kicker}><b>The boards</b> · Mk I</p>
          <h2 id="hw-family" className={cat.h2}>Arc, Ion and Quark.</h2>
          <p className={cat.lede}>Open a board for its 3D model, features, full specs and status.</p>
        </div>
        <Reveal><BoardLineup /></Reveal>
      </section>

      <section className={cat.block} aria-labelledby="hw-fit">
        <div className={cat.blockHead}>
          <p className={cat.kicker}><b>How they connect</b></p>
          <h2 id="hw-fit" className={cat.h2}>One way to wire them together.</h2>
          <p className={cat.lede}>Quark sends floor odometry to Arc, Arc collects the sensors, and Ion puts everything on one network with the robot controller. Each board also works on its own.</p>
        </div>
        <Reveal>
          <ol className={hw.chain}>
            {wiring.map((w, i) => (
              <li key={w.from} className={hw.chainStep}>
                <span className={hw.chainNode}>
                  <b>{w.from}</b>
                  <em>{w.note}</em>
                </span>
                <span className={hw.chainLink}><span>{w.link}</span></span>
                {i === wiring.length - 1 && (
                  <span className={`${hw.chainNode} ${hw.chainEnd}`}>
                    <b>{w.to}</b>
                    <em>or a roboRIO</em>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className={cat.block} aria-labelledby="hw-open">
        <div className={hw.split}>
          <div>
            <p className={cat.kicker}><b>Open source</b></p>
            <h2 id="hw-open" className={cat.h2}>Build your own, or order from us.</h2>
          </div>
          <div className={hw.points}>
            {hardware.open.map((o) => (
              <p key={o.t} className={cat.note}><b>{o.t}</b> {o.d}</p>
            ))}
            <div className={cat.row}>
              <a className={`${cat.btn} ${cat.quiet}`} href={arc.url} target="_blank" rel="noreferrer noopener">Arc on GitHub <Arrow /></a>
            </div>
          </div>
        </div>
      </section>

      <section className={cat.block} aria-labelledby="hw-order">
        <div className={cat.blockHead}>
          <p className={cat.kicker}><b>Ordering</b> · from Team 5805</p>
          <h2 id="hw-order" className={cat.h2}>How ordering works.</h2>
          <p className={cat.lede}>Arc is {`$${arc.price}`} a board, assembled. Ion and Quark can be reserved now; prices come later.</p>
        </div>
        <ol className={hw.steps}>
          {orderSteps.map((s, i) => (
            <li key={s.t} className={`${cat.card} ${hw.step}`}>
              <div className={`${cat.cardCore} ${hw.stepCore}`}>
                <span className={hw.stepNum}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className={cat.h3}>{s.t}</h3>
                <p className={cat.note}>{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className={cat.row}>
          <a className={cat.btn} href="#/pcbs/order">Start an order <Arrow /></a>
        </div>
      </section>

      <section className={cat.block} aria-labelledby="hw-faq">
        <div className={cat.blockHead}>
          <p className={cat.kicker}><b>FAQ</b></p>
          <h2 id="hw-faq" className={cat.h2}>Questions.</h2>
        </div>
        <div className={hw.faq}>
          {boardFaq.map(([q, a]) => (
            <details key={q} className={hw.faqItem}>
              <summary>{q}<span aria-hidden="true" /></summary>
              <p className={cat.note}>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
