import { useState } from 'react'
import RobotViewer from '../RobotViewer'
import Reveal from '../Reveal'
import BoardLineup, { StagePill, money } from './BoardLineup'
import { boards, boardById } from '../../data/boards'
import cat from '../Catalyst.module.css'
import hw from './Hardware.module.css'

// One board's page, #/pcbs/<id>: the board in 3D (drag to turn it), its renders, the full specification,
// its connectors, what is not proven yet, and a way to order it.

function Arrow() {
  return <i className={cat.btnIcon} aria-hidden="true">↗</i>
}

function Renders({ board }) {
  const [view, setView] = useState(0)
  const ratio = board.shots.reduce((r, s) => Math.max(r, s.h / s.w), 0)
  return (
    <figure className={`${cat.card} ${hw.renders}`}>
      <div className={`${cat.cardCore} ${hw.rendersCore}`}>
        <div className={hw.rendersStage} style={{ '--stage-ratio': `1 / ${ratio}` }}>
          {board.shots.map((s, i) => (
            <img key={s.src} src={s.src} alt={s.alt} className={hw.renderShot} data-on={i === view || undefined}
              loading="lazy" decoding="async" width={s.w} height={s.h} />
          ))}
        </div>
        <figcaption className={hw.rendersBar}>
          <span>Rendered from the board file</span>
          <span className={cat.switch} role="tablist" aria-label={`${board.name} renders`}>
            {board.shots.map((s, i) => (
              <button key={s.src} type="button" role="tab" aria-selected={i === view} className={cat.switchBtn} onClick={() => setView(i)}>
                {s.label}
              </button>
            ))}
          </span>
        </figcaption>
      </div>
    </figure>
  )
}

export default function BoardPage({ id }) {
  const board = boardById(id)
  const [failed, setFailed] = useState(false)

  if (!board) {
    return (
      <div className={cat.page}>
        <div className={hw.missing}>
          <p className={cat.kicker}><b>Catalyst hardware</b></p>
          <h1 className={hw.h1}>No board called “{id}”.</h1>
          <p className={cat.lede}>These are the boards we make:</p>
          <BoardLineup compact />
        </div>
      </div>
    )
  }

  const index = boards.indexOf(board)
  const others = boards.filter((b) => b !== board)
  const orderHref = `#/pcbs/order/${board.id}`

  return (
    <div className={cat.page}>
      <a className={hw.back} href="#/pcbs"><span aria-hidden="true">←</span> All boards</a>

      <header className={hw.boardHero}>
        <figure className={`${cat.card} ${hw.viewer}`}>
          <div className={`${cat.cardCore} ${hw.viewerCore}`}>
            <div className={hw.viewerStage}>
              <span className={hw.viewerGlow} aria-hidden="true" />
              {failed ? (
                <img className={hw.viewerFallback} src={board.shots[0].src} alt={board.shots[0].alt} width={board.shots[0].w} height={board.shots[0].h} />
              ) : (
                <RobotViewer
                  model={board.model}
                  rest={0.62}
                  az={0.55}
                  label={`${board.name} in 3D, from its KiCad board file. Drag to rotate.`}
                  onFail={() => setFailed(true)}
                />
              )}
            </div>
            <figcaption className={hw.viewerBar}>
              <span>{failed ? 'Rendered from the board file' : 'Drag to rotate'}</span>
              <span>{board.model.note || `3D, from the board file · ${board.model.mb.toFixed(1)} MB`}</span>
            </figcaption>
          </div>
        </figure>

        <div className={hw.boardCopy}>
          <p className={cat.kicker}><b>Catalyst hardware</b> · {String(index + 1).padStart(2, '0')} of {String(boards.length).padStart(2, '0')}</p>
          <div className={hw.boardTags}>
            <span className={hw.rolePill}>{board.role}</span>
            <span className={hw.markTag}>{board.mark} · {board.rev}</span>
          </div>
          <h1 className={hw.h1}>{board.name}</h1>
          <p className={hw.line}>{board.line}</p>
          {board.about.map((p) => <p key={p.slice(0, 24)} className={cat.lede}>{p}</p>)}

          <div className={hw.buy}>
            <div className={hw.buyPrice}>
              {board.price ? (
                <><b>{money(board.price)}</b><span>{board.priceNote}</span></>
              ) : (
                <><b className={hw.buyTbd}>Reserve</b><span>{board.priceNote}</span></>
              )}
            </div>
            <StagePill board={board} />
          </div>
          <div className={cat.row}>
            <a className={cat.btn} href={orderHref}>{board.price ? `Order ${board.short}` : `Reserve ${board.short}`} <Arrow /></a>
            {board.url && (
              <a className={`${cat.btn} ${cat.quiet}`} href={board.url} target="_blank" rel="noreferrer noopener">Design files</a>
            )}
          </div>
        </div>
      </header>

      <Reveal>
        <dl className={hw.glance}>
          {board.glance.map((g) => (
            <div key={g.k}>
              <dt>{g.k}</dt>
              <dd>{g.v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <section className={cat.block} aria-labelledby="hw-feat">
        <div className={cat.blockHead}>
          <p className={cat.kicker}><b>{board.name}</b></p>
          <h2 id="hw-feat" className={cat.h2}>Features.</h2>
        </div>
        <Reveal>
          <ul className={hw.features}>
            {board.features.map((f, i) => (
              <li key={f.t} className={hw.feature}>
                <span className={hw.featureNum}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className={hw.featureTitle}>{f.t}</h3>
                <p className={cat.note}>{f.d}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {board.builds && (
        <section className={cat.block} aria-labelledby="hw-builds">
          <div className={cat.blockHead}>
            <p className={cat.kicker}><b>Versions</b></p>
            <h2 id="hw-builds" className={cat.h2}>Two versions.</h2>
            <p className={cat.lede}>Same board. The base version leaves the Pro parts off.</p>
          </div>
          <ul className={hw.builds}>
            {board.builds.map((b) => (
              <li key={b.id} className={`${cat.card} ${hw.build}`}>
                <div className={`${cat.cardCore} ${hw.buildCore}`}>
                  <h3 className={cat.h3}>{b.name}</h3>
                  <p className={cat.note}>{b.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={cat.block} aria-labelledby="hw-renders">
        <div className={hw.split}>
          <div>
            <p className={cat.kicker}><b>Renders</b></p>
            <h2 id="hw-renders" className={cat.h2}>The board.</h2>
            <p className={cat.lede}>Rendered in KiCad from the board file. Parts without a model in KiCad’s library use the closest one it has.</p>
          </div>
          <Renders board={board} />
        </div>
      </section>

      <section className={cat.block} aria-labelledby="hw-specs">
        <div className={cat.blockHead}>
          <p className={cat.kicker}><b>{board.name}</b> · {board.mark}, {board.rev}</p>
          <h2 id="hw-specs" className={cat.h2}>Specifications.</h2>
        </div>
        <div className={hw.specGrid}>
          {board.specs.map((g) => (
            <section key={g.title} className={`${cat.card} ${hw.specCard}`} aria-label={g.title}>
              <div className={`${cat.cardCore} ${hw.specCore}`}>
                <h3 className={hw.specTitle}>{g.title}</h3>
                <dl className={hw.specList}>
                  {g.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className={cat.block} aria-labelledby="hw-ports">
        <div className={hw.split}>
          <div>
            <p className={cat.kicker}><b>I/O</b></p>
            <h2 id="hw-ports" className={cat.h2}>Connectors.</h2>
          </div>
          <table className={hw.ports}>
            <tbody>
              {board.connectors.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={cat.block} aria-labelledby="hw-status">
        <div className={hw.statusGrid}>
          <div className={`${cat.card} ${hw.statusCard}`}>
            <div className={`${cat.cardCore} ${hw.statusCore}`}>
              <p className={cat.kicker}><b>Status</b></p>
              <h2 id="hw-status" className={hw.statusHead}><StagePill board={board} /></h2>
              <p className={cat.note}>{board.status}</p>
            </div>
          </div>
          <div className={`${cat.card} ${hw.statusCard}`}>
            <div className={`${cat.cardCore} ${hw.statusCore}`}>
              <p className={cat.kicker}><b>Open source</b></p>
              <p className={cat.note}>
                {board.short} is open source, so anyone can have it made. We order boards in batches to bring the
                price down, so if your team doesn’t have the money or the tools to get boards made, you can buy one
                from us for less than ordering one yourself.
              </p>
              {board.url ? (
                <p className={cat.fine}>{board.licence} · <a className={cat.inline} href={board.url} target="_blank" rel="noreferrer noopener">Design files on GitHub</a></p>
              ) : (
                <p className={cat.fine}>Design files coming soon.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className={`${cat.block} ${hw.orderBand}`} aria-labelledby="hw-get">
        <div className={hw.orderBandCopy}>
          <p className={cat.kicker}><b>Order</b></p>
          <h2 id="hw-get" className={cat.h2}>{board.price ? `${board.short}, ${money(board.price)} a board.` : `Reserve ${board.short}.`}</h2>
          <p className={cat.lede}>{board.price ? 'Assembled and ready to use. The order form writes the email for you.' : 'No price yet. Reserve one and we’ll tell you the price before you pay anything.'}</p>
        </div>
        <a className={cat.btn} href={orderHref}>{board.price ? `Order ${board.short}` : `Reserve ${board.short}`} <Arrow /></a>
      </section>

      <nav className={hw.more} aria-label="Other boards">
        <p className={cat.kicker}><b>Other boards</b></p>
        <ul>
          {others.map((b) => (
            <li key={b.id}>
              <a className={hw.moreLink} href={`#/pcbs/${b.id}`}>
                <img src={b.shots[0].src} alt="" loading="lazy" decoding="async" width={b.shots[0].w} height={b.shots[0].h} />
                <span>
                  <b>{b.name}</b>
                  <em>{b.role}</em>
                </span>
                <i aria-hidden="true">→</i>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
