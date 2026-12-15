import { useState } from 'react'
import Reveal from './Reveal'
import { scrollTo } from '../lib/smoothScroll'
import { AutonomyDemo, StatesDemo } from './CatalystDemos'
import {
  catalyst, catalystGlance, catalystSunset, catalystLines, catalystPillars, catalystExample, catalystConsole, catalystApp, catalystTools,
  catalystBoards,
} from '../data/catalyst'
import styles from './Catalyst.module.css'

// The Catalyst page: what the library is, the two lines a team can install today, what 2.0 adds (by
// the names the code uses), and the tools around it. Every claim comes from src/data/catalyst.js,
// which says where each one was checked.

/* A small Java tint — enough to read the README's example, not a highlighter. */
const TOKENS = /(\/\/[^\n]*)|("(?:[^"\\]|\\.)*")|(\b\d+(?:\.\d+)?\b)|(\b(?:new|true|false|null)\b)|(\b[A-Z][A-Za-z0-9_]*\b)|(\.[a-z][A-Za-z0-9_]*(?=\())/g
function Java({ code }) {
  const out = []
  let last = 0
  for (const m of code.matchAll(TOKENS)) {
    if (m.index > last) out.push(code.slice(last, m.index))
    const cls = m[1] ? styles.tComment : m[2] ? styles.tString : m[3] ? styles.tNumber : m[4] ? styles.tKeyword : m[5] ? styles.tType : styles.tCall
    out.push(<span key={m.index} className={cls}>{m[0]}</span>)
    last = m.index + m[0].length
  }
  out.push(code.slice(last))
  return out
}

function Arrow() {
  return <i className={styles.btnIcon} aria-hidden="true">↗</i>
}

function CopyField({ value, label }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* No clipboard (insecure context): the URL is selectable text anyway. */
    }
  }
  return (
    <div className={styles.copy}>
      <code className={styles.copyValue} aria-label={label}>{value}</code>
      <button type="button" className={styles.copyBtn} onClick={copy} data-copied={copied || undefined}>
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  )
}

function ConsoleShowcase() {
  const [shot, setShot] = useState(0)
  const c = catalystConsole
  return (
    <section className={styles.block} aria-labelledby="cat-console">
      <div className={styles.blockHead}>
        <p className={styles.kicker}>Catalyst Console {c.version} · {c.platforms}</p>
        <h2 id="cat-console" className={styles.h2}>The dashboard our drivers watch.</h2>
        <p className={styles.lede}>{c.lede}</p>
      </div>

      <div className={styles.device}>
        <div className={styles.deviceCore}>
          {c.shots.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              className={styles.shot}
              data-on={i === shot || undefined}
              loading="lazy"
              width="1600"
              height="1000"
            />
          ))}
        </div>
      </div>

      <div className={styles.consoleBar}>
        <div className={styles.switch} role="tablist" aria-label="Console views">
          {c.shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === shot}
              className={styles.switchBtn}
              onClick={() => setShot(i)}
            >
              {i === 0 ? 'Park' : 'Drive'}
            </button>
          ))}
        </div>
        <p className={styles.shotCaption}>{c.shots[shot].caption}</p>
      </div>

      <div className={styles.consoleFoot}>
        <ul className={styles.ticks}>
          {c.features.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <div className={styles.consoleCta}>
          <a className={styles.btn} href={c.url} target="_blank" rel="noreferrer noopener">
            Download Console <Arrow />
          </a>
          <p className={styles.fine}>{c.note}</p>
        </div>
      </div>
    </section>
  )
}

/* One board: its renders with a view switch (like the Console's), then what it is, its specs and how
   to get one. A board still to come says so in its pill and offers a question instead of an order. */
function BoardCard({ board, order }) {
  const [view, setView] = useState(0)
  const subject = `${order.subject}: ${board.name}`
  const mail = `mailto:${order.email}?subject=${encodeURIComponent(subject)}`
  const head = `cat-${board.id}`
  // The frame takes the tallest render's shape, so switching views never changes the layout.
  const ratio = board.shots.reduce((r, s) => Math.max(r, s.h / s.w), 0)
  return (
    <article className={`${styles.card} ${styles.board}`} aria-labelledby={head} data-coming={board.coming || undefined}>
      <div className={`${styles.cardCore} ${styles.boardCore}`}>
        <div className={styles.boardArt}>
          <div className={styles.boardStage} style={{ '--stage-ratio': `1 / ${ratio}` }}>
            {board.shots.map((s, i) => (
              <img
                key={s.src}
                src={s.src}
                alt={s.alt}
                className={styles.boardShot}
                data-on={i === view || undefined}
                loading="lazy"
                width={s.w}
                height={s.h}
              />
            ))}
          </div>
          <div className={styles.switch} role="tablist" aria-label={`${board.name} views`}>
            {board.shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === view}
                className={styles.switchBtn}
                onClick={() => setView(i)}
              >
                {board.views[i]}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.boardInfo}>
          <div className={styles.lineTop}>
            <span className={styles.pill}>{board.coming ? 'Coming' : board.role}</span>
            <span className={styles.version}>{board.mark} · {board.rev}</span>
          </div>
          <h3 id={head} className={styles.boardName}>{board.name}</h3>
          {board.coming && <p className={styles.boardRole}>{board.role}</p>}
          <p className={styles.note}>{board.line}</p>
          <dl className={styles.specs}>
            {board.specs.map((s) => (
              <div key={s.k}>
                <dt>{s.k}</dt>
                <dd>{s.v}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.fine}>{board.limit} {board.status}</p>
          {board.price && (
            <p className={styles.price}>
              {board.price} <span>{board.priceNote}</span>
            </p>
          )}
          <div className={styles.row}>
            <a className={board.coming ? `${styles.btn} ${styles.quiet}` : styles.btn} href={mail}>
              {board.coming ? `Ask about ${board.name.replace('Catalyst ', '')}` : order.label} <Arrow />
            </a>
            {board.url && (
              <a className={`${styles.btn} ${styles.quiet}`} href={board.url} target="_blank" rel="noreferrer noopener">
                Design files
              </a>
            )}
          </div>
          {!board.coming && <p className={styles.fine}>{board.licence}. {order.note}</p>}
        </div>
      </div>
    </article>
  )
}

function Boards() {
  const b = catalystBoards
  return (
    <section className={styles.block} aria-labelledby="cat-boards">
      <div className={styles.blockHead}>
        <p className={styles.kicker}><b>New</b> · Catalyst hardware</p>
        <h2 id="cat-boards" className={styles.h2}>{b.title}</h2>
        <p className={styles.lede}>{b.lede}</p>
      </div>
      {b.boards.map((board) => <BoardCard key={board.id} board={board} order={b.order} />)}
    </section>
  )
}

export default function Catalyst() {
  return (
    <div className={styles.page}>
      {/* ── the library ─────────────────────────────────────────────── */}
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>
            <b>Open source</b> · {catalyst.license} licence · {catalyst.kicker}
          </p>
          {/* The library's own lockup, as its banners draw it: the bolt, a light "Frc", a heavy
              "Catalyst", and the version in the signal colour. */}
          <h1 className={styles.h1} aria-label={catalyst.name}>
            <svg className={styles.bolt} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M13.5 2 5 13h5l-1.5 9L19 10h-5.5z" />
            </svg>
            <span aria-hidden="true">
              <span className={styles.frc}>Frc</span>Catalyst <span className={styles.ver}>{catalyst.version}</span>
            </span>
          </h1>
          <p className={styles.tagline}>{catalyst.motto}</p>
          <p className={styles.release}>
            <span className={styles.releasePill}>{catalyst.release.version}</span>
            <span>{catalyst.release.note}</span>
            <span className={styles.releaseNext}>
              Next:{' '}
              <a className={styles.inline} href={catalyst.next.url} target="_blank" rel="noreferrer noopener">
                {catalyst.next.name} {catalyst.next.version}
              </a>
              , in development
            </span>
          </p>
          <p className={styles.sub}>{catalyst.tagline}</p>
          <p className={styles.lede}>{catalyst.description}</p>
          <div className={styles.row}>
            {/* A button, not an #anchor: the site's router reads every hash as a route. */}
            <button
              type="button"
              className={styles.btn}
              onClick={() => scrollTo('#cat-lines', { offset: -110 })}
            >
              Install 2.0 <Arrow />
            </button>
            <a className={`${styles.btn} ${styles.quiet}`} href={catalyst.docsUrl} target="_blank" rel="noreferrer noopener">
              2.0 docs
            </a>
            <a className={`${styles.btn} ${styles.quiet}`} href={catalyst.repoUrl} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
          </div>
        </div>
        <figure className={styles.code}>
          <div className={styles.codeCore}>
            <div className={styles.codeTop} aria-hidden="true">
              <span /><span /><span />
              <em>Elevator.java</em>
            </div>
            <pre className={styles.pre}><code><Java code={catalystExample.code} /></code></pre>
          </div>
          <figcaption className={styles.fine}>{catalystExample.caption}</figcaption>
        </figure>
      </header>

      {/* ── 2.0 at a glance ─────────────────────────────────────────── */}
      <dl className={styles.glance}>
        {catalystGlance.map((g) => (
          <div key={g.label}>
            <dt>{g.label}</dt>
            <dd>{g.value}</dd>
          </div>
        ))}
      </dl>

      {/* ── what 2.0 adds, the headline two live on the robot ───────── */}
      <AutonomyDemo />
      <StatesDemo />

      <section className={styles.block} aria-labelledby="cat-pillars">
        <div className={styles.blockHead}>
          <p className={styles.kicker}>New in 2.0</p>
          <h2 id="cat-pillars" className={styles.h2}>A library for the whole robot.</h2>
          <p className={styles.lede}>
            2.0 is our second revision, built for FIRST’s new control system. It started as a box of
            mechanisms; it now runs the robot end to end.
          </p>
        </div>
        <Reveal className={styles.pillars} stagger={0.05} y={20}>
          {catalystPillars.map((p) => (
            <article key={p.title} className={styles.pillar}>
              <h3 className={styles.h3}>{p.title}</h3>
              <p className={styles.note}>{p.body}</p>
              <ul className={styles.names}>
                {p.names.map((n) => <li key={n}>{n}</li>)}
              </ul>
            </article>
          ))}
        </Reveal>
      </section>

      {/* ── install: 2.0, and 1.x on its way out ────────────────────── */}
      <section className={styles.block} aria-labelledby="cat-lines">
        <div className={styles.blockHead}>
          <p className={styles.kicker}>Install</p>
          <h2 id="cat-lines" className={styles.h2}>Start on 2.0.</h2>
          <p className={styles.lede}>
            Paste the URL into WPILib’s <em>Manage Vendor Libraries → Install new libraries (online)</em>.{' '}
            <a className={styles.inline} href={catalyst.versionsUrl} target="_blank" rel="noreferrer noopener">Every version</a>
          </p>
        </div>
        {catalystLines.filter((l) => l.id === 'beta').map((l) => (
          <article key={l.id} className={`${styles.card} ${styles.install}`} data-line={l.id}>
            <div className={`${styles.cardCore} ${styles.installCore}`}>
              <div className={styles.installMain}>
                <div className={styles.lineTop}>
                  <span className={styles.pill}>{l.label}</span>
                  <span className={styles.version}>{l.version}</span>
                </div>
                <h3 className={styles.h3}>{l.title}</h3>
                <ul className={styles.chips}>
                  {l.platform.map((x) => <li key={x}>{x}</li>)}
                </ul>
                <p className={styles.note}>{l.note}</p>
              </div>
              <div className={styles.installSide}>
                <p className={styles.label}>Vendordep URL</p>
                <CopyField value={l.vendordep} label={`Vendordep URL for ${l.version}`} />
                <a className={styles.inline} href={l.docs} target="_blank" rel="noreferrer noopener">Read the 2.0 docs ↗</a>
              </div>
            </div>
          </article>
        ))}
        {catalystLines.filter((l) => l.id === 'stable').map((l) => (
          <aside key={l.id} className={styles.sunset} aria-labelledby="cat-sunset">
            <div>
              <p id="cat-sunset" className={styles.sunsetTitle}>{catalystSunset.title}</p>
              <p className={styles.sunsetBody}>{catalystSunset.body}</p>
            </div>
            <div className={styles.legacy}>
              <p className={styles.label}>{catalystSunset.lead} {l.title.replace(', for the roboRIO', '')} {l.version}</p>
              <CopyField value={l.vendordep} label={`Vendordep URL for ${l.version}`} />
              <a className={styles.inline} href={l.docs} target="_blank" rel="noreferrer noopener">1.x docs ↗</a>
            </div>
          </aside>
        ))}
      </section>

      {/* ── the boards: Arc, and Ion on the way ─────────────────────── */}
      <Boards />

      {/* ── the tools around it ─────────────────────────────────────── */}
      <ConsoleShowcase />

      <section className={styles.block} aria-label="More Catalyst tools">
        <Reveal className={styles.pair} stagger={0.08} y={24}>
          {[catalystApp, catalystTools].map((t) => (
            <article key={t.name} className={styles.card}>
              <div className={styles.cardCore}>
                <p className={styles.kicker}>{t.name}{t.version ? ` ${t.version}` : ''}{t.platforms ? ` · ${t.platforms}` : ''}</p>
                <p className={styles.note}>{t.lede}</p>
                <a className={`${styles.btn} ${styles.quiet}`} href={t.url} target="_blank" rel="noreferrer noopener">
                  {t.version ? 'Download' : 'Open the tools'}
                </a>
              </div>
            </article>
          ))}
        </Reveal>
      </section>
    </div>
  )
}
