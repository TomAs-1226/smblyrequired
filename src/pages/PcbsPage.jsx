import Reveal from '../components/Reveal'
import BoardLineup from '../components/hardware/BoardLineup'
import { boards, hardware, wiring, orderSteps, boardFaq } from '../data/boards'
import cat from '../components/Catalyst.module.css'
import hw from '../components/hardware/Hardware.module.css'

// #/pcbs: the Catalyst boards as a family. What each is for, how they fit together, how to get one.
// Each board's own page (components/hardware/BoardPage.jsx) carries the 3D model and the full specs.

function Arrow() {
  return <i className={cat.btnIcon} aria-hidden="true">↗</i>
}

export default function PcbsPage() {
  const [arc, ion, quark] = boards
  return (
    <div className={cat.page}>
      <header className={hw.hero}>
        <div className={hw.heroCopy}>
          <p className={cat.kicker}><b>{hardware.name}</b> · Team 5805</p>
          <h1 className={hw.h1}>{hardware.title}</h1>
          <p className={cat.lede}>{hardware.lede}</p>
          <div className={cat.row}>
            <a className={cat.btn} href="#/pcbs/order">Order boards <Arrow /></a>
            <a className={`${cat.btn} ${cat.quiet}`} href="#/pcbs/arc">Meet Arc</a>
          </div>
        </div>
        {/* Three renders stacked like boards on a bench. Decoration: the lineup below names them. */}
        <div className={hw.stack} aria-hidden="true">
          <img className={hw.stackIon} src={ion.shots[0].src} alt="" width={ion.shots[0].w} height={ion.shots[0].h} decoding="async" />
          <img className={hw.stackArc} src={arc.shots[0].src} alt="" width={arc.shots[0].w} height={arc.shots[0].h} decoding="async" />
          <img className={hw.stackQuark} src={quark.shots[0].src} alt="" width={quark.shots[0].w} height={quark.shots[0].h} decoding="async" />
        </div>
      </header>

      <section className={cat.block} aria-labelledby="hw-family">
        <div className={cat.blockHead}>
          <p className={cat.kicker}><b>The family</b> · Mk I</p>
          <h2 id="hw-family" className={cat.h2}>Three boards, one robot.</h2>
          <p className={cat.lede}>Each one does a single job well and talks to the rest over the links a robot already has. Open a board for its 3D model, the full specification and where it stands.</p>
        </div>
        <Reveal><BoardLineup /></Reveal>
      </section>

      <section className={cat.block} aria-labelledby="hw-fit">
        <div className={cat.blockHead}>
          <p className={cat.kicker}><b>How they fit</b> · one way to wire them</p>
          <h2 id="hw-fit" className={cat.h2}>From the carpet to the controller.</h2>
          <p className={cat.lede}>Quark watches the floor, Arc gathers every sensor, and Ion carries it all onto one network with the robot controller. Each also works on its own.</p>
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
            <p className={cat.kicker}><b>Built in the open</b></p>
            <h2 id="hw-open" className={cat.h2}>Checked before it is copper.</h2>
          </div>
          <div className={hw.points}>
            <p className={cat.note}><b>Designed in KiCad by Team 5805,</b> with scripts beside each board that generate its schematic, layout and manufacturing files, so every change can be traced.</p>
            <p className={cat.note}><b>Checked in software first.</b> Rule checks, a net-by-net comparison with the schematic, and circuit simulation of the power path, the wiring mistakes a pit makes and, on Ion, the memory and network timing.</p>
            <p className={cat.note}><b>Honest about what is not proven.</b> Each board’s page lists what only a powered board can show. None has been powered yet: Arc’s first boards are on order.</p>
            <p className={cat.note}><b>Open hardware.</b> Arc’s design files are on <a className={cat.inline} href={arc.url} target="_blank" rel="noreferrer noopener">GitHub</a> under CERN-OHL-P v2. Ion and Quark follow once they are built and proven.</p>
          </div>
        </div>
      </section>

      <section className={cat.block} aria-labelledby="hw-order">
        <div className={cat.blockHead}>
          <p className={cat.kicker}><b>Ordering</b> · from Team 5805</p>
          <h2 id="hw-order" className={cat.h2}>Order straight from the team.</h2>
          <p className={cat.lede}>Arc is {`$${arc.price}`} a board, assembled. Ion and Quark can be reserved now and get a price before their first batch.</p>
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
          <p className={cat.kicker}><b>Questions</b></p>
          <h2 id="hw-faq" className={cat.h2}>Before you ask.</h2>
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
