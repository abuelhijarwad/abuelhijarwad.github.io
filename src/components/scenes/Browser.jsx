import { ink } from './shared'

/**
 * A browser window for the website scenes. Children are placed with absolute positions in em,
 * measured from the top-left corner of the window (the title bar is 4.2em high).
 */
/** Absolutely placed text: the box is placed in em, the text carries its own size (never both on one element). */
export function Txt({ left, top, fs, style, dir = 'auto', children }) {
  return (
    <span style={{ position: 'absolute', left: `${left}em`, top: `${top}em`, whiteSpace: 'nowrap' }}>
      <span dir={dir} style={{ fontSize: fs, ...style }}>
        {children}
      </span>
    </span>
  )
}

export default function Browser({ style, children }) {
  return (
    <div
      style={{
        ...style,
        overflow: 'hidden',
        borderRadius: '2.2em',
        background: '#fff',
        color: ink,
        boxShadow: '0 3em 5em -2em color-mix(in oklab, var(--dv0) 55%, transparent), inset 0 0 0 .14em var(--sm)',
      }}
    >
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '4.2em', background: 'color-mix(in oklab, var(--sm) 55%, #fff)' }}>
        {[0, 1, 2].map((k) => (
          <i key={k} style={{ position: 'absolute', left: `${1.8 + k * 1.7}em`, top: '1.55em', width: '1.1em', height: '1.1em', borderRadius: '50%', background: k === 0 ? 'var(--sa)' : 'var(--sm)' }} />
        ))}
        <i style={{ position: 'absolute', left: '9em', right: '9em', top: '.9em', height: '2.4em', borderRadius: 999, background: '#fff', boxShadow: 'inset 0 0 0 .1em var(--sm)' }} />
      </div>
      {children}
    </div>
  )
}
