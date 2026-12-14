import { useI18n } from '../../i18n'
import { Mark } from '../Logo'
import { themes, themeStyle, at, Glow, Device, btnFill, ink, mist } from './shared'

const muted = 'color-mix(in oklab, var(--dv) 62%, #fff)'
const CYCLE = '9s'

/** A barrier gate, a controller on its post, and the phone that opens it. One 9 s loop. */
export default function GatesScene() {
  const { t } = useI18n()
  const s = t.scene.gates
  return (
    <div className="scene-root absolute inset-0 overflow-hidden" dir="ltr" style={themeStyle(themes.gates)}>
      <Glow x={28} y={42} size={56} opacity={0.2} />
      <Glow x={80} y={30} size={36} opacity={0.16} />

      {/* Ground */}
      <i aria-hidden="true" style={at(3, 51, 58, 0.9, { borderRadius: '.5em', background: 'color-mix(in oklab, var(--c-fg) 20%, transparent)' })} />

      {/* Far post, where the arm rests */}
      <div aria-hidden="true" style={at(50, 37, 3.6, 14, { borderRadius: '.9em .9em .3em .3em', background: 'linear-gradient(color-mix(in oklab, var(--dv2) 70%, var(--sa)), var(--dv2))' })}>
        <i style={{ position: 'absolute', left: '.9em', top: '1.2em', width: '1.8em', height: '1.8em', borderRadius: '50%', background: 'var(--sa)', opacity: 0.9 }} />
      </div>

      {/* Post with the controller */}
      <div aria-hidden="true" style={at(6, 25, 9, 26, { borderRadius: '1.6em 1.6em .5em .5em', background: 'linear-gradient(color-mix(in oklab, var(--dv2) 70%, var(--sa)), var(--dv2))', boxShadow: '0 2em 3em -1.6em color-mix(in oklab, var(--dv0) 70%, transparent), inset 0 0 0 .12em rgba(255,255,255,.1)' })}>
        <i style={{ position: 'absolute', left: '1.4em', right: '1.4em', top: '1.6em', height: '1em', borderRadius: '.5em', background: 'var(--dv0)' }} />
        {/* The controller: a small board with a status light */}
        <div style={{ position: 'absolute', left: '1.2em', right: '1.2em', top: '5.4em', height: '9em', borderRadius: '1.1em', background: 'var(--dv0)', boxShadow: 'inset 0 0 0 .12em rgba(255,255,255,.16)' }}>
          <i style={{ position: 'absolute', right: '1em', top: '1em', width: '1.1em', height: '1.1em', borderRadius: '50%', background: '#34c98a', animation: 'blink 1.8s ease-in-out infinite' }} />
          <i style={{ position: 'absolute', left: '1em', top: '1.2em', width: '2.6em', height: '.8em', borderRadius: '.4em', background: 'rgba(255,255,255,.2)' }} />
          <i style={{ position: 'absolute', left: '1em', top: '3em', right: '1em', height: '3.6em', borderRadius: '.6em', background: 'color-mix(in oklab, var(--sa) 38%, var(--dv0))' }} />
        </div>
        {/* Rings: the controller is listening */}
        {[0, 0.8, 1.6].map((d) => (
          <i key={d} style={{ position: 'absolute', left: '50%', top: '10em', width: '10em', height: '10em', margin: '-5em 0 0 -5em', borderRadius: '50%', border: '.25em solid var(--sa)', animation: 'ring 2.4s ease-out infinite', animationDelay: `${d}s`, opacity: 0 }} />
        ))}
      </div>

      {/* The arm */}
      <div
        aria-hidden="true"
        style={{
          ...at(13.6, 31.4, 37, 3.6),
          transformOrigin: '1.8em 50%',
          borderRadius: '1.8em',
          background: 'repeating-linear-gradient(90deg, var(--sa) 0 4.4em, #ffffff 4.4em 8.8em)',
          boxShadow: '0 .8em 1.6em -.8em color-mix(in oklab, var(--dv0) 60%, transparent), inset 0 0 0 .12em rgba(0,0,0,.08)',
          animation: `gate-arm ${CYCLE} ease-in-out infinite`,
        }}
      />
      <i aria-hidden="true" style={at(12.6, 30.6, 5.2, 5.2, { borderRadius: '50%', background: 'var(--dv)', boxShadow: 'inset 0 0 0 .5em var(--dv2)' })} />

      {/* Bluetooth link from the phone to the controller, drawn under the ground line */}
      <svg aria-hidden="true" viewBox="0 0 100 62.5" style={at(0, 0, 100, 62.5, { overflow: 'visible' })} fill="none">
        <path d="M 66 54 H 14 Q 10.5 54 10.5 50.5" stroke="var(--sa)" strokeWidth="0.55" strokeLinecap="round" strokeDasharray="1.6 2.4" style={{ animation: 'dash-flow 1.2s linear infinite' }} />
      </svg>
      <span style={at(32, 52, 13, 4, { display: 'grid', placeItems: 'center', borderRadius: 999, background: '#fff', boxShadow: `inset 0 0 0 .12em ${mist}` })}>
        <span dir="auto" style={{ fontSize: '1.5em', fontWeight: 600, color: ink }}>{s.bluetooth}</span>
      </span>

      {/* Notification: appears while the gate is open */}
      <div
        style={{
          ...at(41, 9, 22, 8.4),
          display: 'flex',
          alignItems: 'center',
          gap: '1.2em',
          padding: '0 1.6em',
          borderRadius: '1.8em',
          background: '#fff',
          boxShadow: `0 1.6em 3em -1.6em color-mix(in oklab, var(--dv0) 55%, transparent), inset 0 0 0 .12em ${mist}`,
          animation: `gate-note ${CYCLE} ease-out infinite`,
          opacity: 0,
        }}
      >
        <span style={{ display: 'grid', placeItems: 'center', width: '3.6em', height: '3.6em', borderRadius: '50%', background: '#34c98a', flex: 'none' }}>
          <svg viewBox="0 0 24 24" style={{ width: '2.2em', height: '2.2em' }} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span style={{ display: 'grid', gap: '.2em' }}>
          <span dir="auto" style={{ fontSize: '1.7em', fontWeight: 700, color: ink }}>{s.opened}</span>
          <span dir="auto" style={{ fontSize: '1.35em', color: muted }}>{s.now}</span>
        </span>
      </div>

      {/* The phone */}
      <Device style={at(66, 4, 27, 55)} radius={4.6} bezel={1.1}>
        <i style={{ position: 'absolute', left: '50%', top: '1em', width: '7em', height: '2em', marginLeft: '-3.5em', borderRadius: '1em', background: 'var(--dv0)' }} />
        <div style={{ position: 'absolute', left: '1.8em', right: '1.8em', top: '4.6em', display: 'flex', alignItems: 'center', gap: '.8em' }}>
          <span style={{ display: 'flex', color: ink }}>
            <Mark className="h-[2.6em] w-[2.6em]" title="" />
          </span>
          <span style={{ fontSize: '1.8em', fontWeight: 700 }}>{s.app}</span>
        </div>

        {/* Gate card */}
        <div style={{ position: 'absolute', left: '1.8em', right: '1.8em', top: '9.6em', padding: '1.2em 1.4em', borderRadius: '1.6em', background: '#fff', boxShadow: `inset 0 0 0 .12em ${mist}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '.6em' }}>
          <span dir="auto" style={{ fontSize: '1.7em', fontWeight: 600 }}>{s.gate}</span>
          <span style={{ position: 'relative', display: 'inline-grid', alignItems: 'center' }}>
            <span dir="auto" style={{ gridArea: '1 / 1', display: 'flex', alignItems: 'center', gap: '.45em', fontSize: '1.35em', color: muted, animation: `hide-open ${CYCLE} linear infinite` }}>
              <i style={{ width: '.7em', height: '.7em', borderRadius: '50%', background: '#34c98a' }} />
              {s.connected}
            </span>
            <span dir="auto" style={{ gridArea: '1 / 1', display: 'flex', alignItems: 'center', gap: '.45em', fontSize: '1.35em', color: 'var(--sd)', fontWeight: 600, animation: `show-open ${CYCLE} linear infinite`, opacity: 0 }}>
              <i style={{ width: '.7em', height: '.7em', borderRadius: '50%', background: 'var(--sa)' }} />
              {s.opening}
            </span>
          </span>
        </div>

        {/* The button */}
        <div style={{ position: 'absolute', left: '50%', top: '25em', width: '17em', height: '17em', marginLeft: '-8.5em' }}>
          {[0, 1.2].map((d) => (
            <i key={d} style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '.3em solid var(--sa)', animation: 'ring 3s ease-out infinite', animationDelay: `${d}s`, opacity: 0 }} />
          ))}
          <i
            style={{
              ...btnFill,
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              animation: `press ${CYCLE} ease-in-out infinite`,
            }}
          >
            <svg viewBox="0 0 24 24" style={{ width: '7em', height: '7em' }} fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9.5" rx="2.6" />
              <path d="M8.2 11V8.4a3.8 3.8 0 0 1 7.3-1.5" />
              <circle cx="12" cy="15.7" r="1" fill="#fff" stroke="none" />
            </svg>
          </i>
        </div>
        <span style={{ position: 'absolute', left: 0, right: 0, top: '44em', display: 'grid', placeItems: 'center', height: '2.4em' }}>
          <span dir="auto" style={{ gridArea: '1 / 1', fontSize: '1.8em', fontWeight: 700, animation: `hide-open ${CYCLE} linear infinite` }}>{s.open}</span>
          <span dir="auto" style={{ gridArea: '1 / 1', fontSize: '1.8em', fontWeight: 700, color: 'var(--sd)', animation: `show-open ${CYCLE} linear infinite`, opacity: 0 }}>{s.opening}</span>
        </span>
      </Device>
    </div>
  )
}
