import { boards } from '../../data/boards'
import cat from '../Catalyst.module.css'
import hw from './Hardware.module.css'

// The three boards side by side, each card a link to its own page. Used on #/pcbs and on the Catalyst page.

export const money = (n) => `$${n.toLocaleString('en-US')}`

export function StagePill({ board }) {
  return (
    <span className={hw.stage} data-stage={board.stage}>
      {board.stageLabel}
    </span>
  )
}

export default function BoardLineup({ compact = false }) {
  return (
    <ul className={hw.lineup} data-compact={compact || undefined}>
      {boards.map((b) => (
        <li key={b.id}>
          <a className={`${cat.card} ${hw.tile}`} href={`#/pcbs/${b.id}`}>
            <span className={`${cat.cardCore} ${hw.tileCore}`}>
              <span className={hw.tileArt}>
                <img src={b.shots[0].src} alt="" loading="lazy" decoding="async" width={b.shots[0].w} height={b.shots[0].h} />
              </span>
              <span className={hw.tileTop}>
                <span className={hw.tileRole}>{b.role}</span>
                <span className={hw.tileMark}>{b.mark} · {b.rev}</span>
              </span>
              <span className={hw.tileName}>{b.name}</span>
              {!compact && <span className={hw.tileLine}>{b.line}</span>}
              <span className={hw.tileFoot}>
                <StagePill board={b} />
                <span className={hw.tilePrice}>{b.price ? money(b.price) : 'Reserve'}</span>
              </span>
              <span className={hw.tileGo} aria-hidden="true">Specs, 3D and ordering <i>→</i></span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
