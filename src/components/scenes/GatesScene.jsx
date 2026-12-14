import { useI18n } from '../../i18n'
import { Mark } from '../Logo'
import { themes, themeStyle, at, Glow, Device, btnFill, ink, mist } from './shared'
import { Txt } from './Browser'

const muted = 'color-mix(in oklab, var(--dv) 62%, #fff)'
const CYCLE = '9s'
const loop = (name, ease = 'linear') => `${name} ${CYCLE} ${ease} infinite`
const PLATE = '12-345-67'

/** An Israeli-style plate: yellow with a blue band. `fs` is the font size of the digits. */
function Plate({ style, fs }) {
  return (
    <span style={{ ...style, display: 'flex', overflow: 'hidden', borderRadius: '.45em', background: '#ffd21f', boxShadow: 'inset 0 0 0 .16em rgba(0,0,0,.6)' }}>
      <i style={{ flex: 'none', width: '17%', background: '#1d4fd7' }} />
      <span style={{ flex: 1, display: 'grid', placeItems: 'center' }}>
        <span dir="ltr" style={{ fontSize: fs, fontWeight: 800, color: '#141414', letterSpacing: '.03em', whiteSpace: 'nowrap' }}>{PLATE}</span>
      </span>
    </span>
  )
}

const corner = { position: 'absolute', width: '1.8em', height: '1.8em', borderColor: 'var(--sa)', borderStyle: 'solid', borderWidth: 0 }

/** A car at the gate: the camera reads the plate, the gate opens, the phone logs the entry. One 9 s loop. */
export default function GatesScene() {
  const { t } = useI18n()
  const s = t.scene.gates
  return (
    <div className="scene-root absolute inset-0 overflow-hidden" dir="ltr" style={themeStyle(themes.gates)}>
      <Glow x={30} y={44} size={58} opacity={0.2} />
      <Glow x={82} y={30} size={36} opacity={0.16} />

      {/* Ground */}
      <i aria-hidden="true" style={at(3, 51, 58, 0.9, { borderRadius: '.5em', background: 'color-mix(in oklab, var(--c-fg) 20%, transparent)' })} />

      {/* Post with the controller */}
      <div aria-hidden="true" style={at(6, 31, 9, 20, { borderRadius: '1.6em 1.6em .5em .5em', background: 'linear-gradient(color-mix(in oklab, var(--sa) 62%, var(--dv2)), color-mix(in oklab, var(--sa) 26%, var(--dv2)))', boxShadow: '0 2em 3em -1.6em color-mix(in oklab, var(--dv0) 70%, transparent), inset 0 0 0 .14em rgba(255,255,255,.18)' })}>
        <i style={{ position: 'absolute', left: '1.4em', right: '1.4em', top: '1.2em', height: '.9em', borderRadius: '.45em', background: 'var(--dv0)' }} />
        <div style={{ position: 'absolute', left: '1.2em', right: '1.2em', top: '4em', height: '8.4em', borderRadius: '1.1em', background: 'var(--dv0)', boxShadow: 'inset 0 0 0 .12em rgba(255,255,255,.16)' }}>
          <i style={{ position: 'absolute', right: '1em', top: '1em', width: '1.1em', height: '1.1em', borderRadius: '50%', background: '#34c98a', animation: 'blink 1.8s ease-in-out infinite' }} />
          <i style={{ position: 'absolute', left: '1em', top: '1.2em', width: '2.6em', height: '.8em', borderRadius: '.4em', background: 'rgba(255,255,255,.2)' }} />
          <i style={{ position: 'absolute', left: '1em', top: '3.2em', right: '1em', height: '3.4em', borderRadius: '.6em', background: 'color-mix(in oklab, var(--sa) 38%, var(--dv0))' }} />
        </div>
        {[0, 0.8, 1.6].map((d) => (
          <i key={d} style={{ position: 'absolute', left: '50%', top: '8.2em', width: '10em', height: '10em', margin: '-5em 0 0 -5em', borderRadius: '50%', border: '.25em solid var(--sa)', animation: 'ring 2.4s ease-out infinite', animationDelay: `${d}s`, opacity: 0 }} />
        ))}
      </div>

      {/* Far post with the camera */}
      <div aria-hidden="true" style={at(50, 30, 3.6, 21, { borderRadius: '.9em .9em .3em .3em', background: 'linear-gradient(color-mix(in oklab, var(--sa) 62%, var(--dv2)), color-mix(in oklab, var(--sa) 26%, var(--dv2)))' })} />
      <div aria-hidden="true" style={at(46.2, 25, 11, 5.6, { borderRadius: '1.2em', background: 'var(--dv)', boxShadow: 'inset 0 0 0 .12em rgba(255,255,255,.14), 0 1.4em 2em -1.2em color-mix(in oklab, var(--dv0) 70%, transparent)' })}>
        <i style={{ position: 'absolute', left: '1.2em', top: '1.2em', width: '3.2em', height: '3.2em', borderRadius: '50%', background: 'var(--dv0)', boxShadow: 'inset 0 0 0 .3em var(--sa)' }}>
          <i style={{ position: 'absolute', left: '1em', top: '1em', width: '1.2em', height: '1.2em', borderRadius: '50%', background: 'color-mix(in oklab, var(--sa) 60%, #fff)' }} />
        </i>
        <i style={{ position: 'absolute', right: '1.4em', top: '1.4em', width: '1em', height: '1em', borderRadius: '50%', background: 'var(--sa)', animation: 'blink 1.2s ease-in-out infinite' }} />
      </div>

      {/* The car, seen from the front */}
      <div aria-hidden="true" style={at(20.5, 34, 24, 17)}>
        <div style={{ position: 'absolute', left: '3.2em', top: 0, width: '17.6em', height: '8.8em', background: '#5b6886', clipPath: 'polygon(13% 0, 87% 0, 100% 100%, 0 100%)' }} />
        <div style={{ position: 'absolute', left: '4.6em', top: '1em', width: '14.8em', height: '6.6em', background: '#1c2740', clipPath: 'polygon(13% 0, 87% 0, 100% 100%, 0 100%)' }} />
        <div style={{ position: 'absolute', left: 0, top: '7.4em', width: '24em', height: '8.6em', borderRadius: '2.4em 2.4em 1.4em 1.4em', background: 'linear-gradient(#66749a, #4a5676)', boxShadow: 'inset 0 .2em 0 rgba(255,255,255,.22), 0 1.6em 2.4em -1.4em rgba(5,16,31,.6)' }} />
        {[1.6, 18.2].map((x) => (
          <i key={x} style={{ position: 'absolute', left: `${x}em`, top: '9.2em', width: '4.2em', height: '2.2em', borderRadius: '1em', background: '#fff3bd', boxShadow: '0 0 1.6em .2em rgba(255,243,189,.55)' }} />
        ))}
        <i style={{ position: 'absolute', left: '8em', top: '9.4em', width: '8em', height: '1.4em', borderRadius: '.7em', background: '#1c2740' }} />
        <Plate style={{ position: 'absolute', left: '7.3em', top: '11.6em', width: '9.4em', height: '3.1em' }} fs="1.45em" />
        {[1.6, 18].map((x) => (
          <i key={x} style={{ position: 'absolute', left: `${x}em`, top: '14.2em', width: '4.4em', height: '2.8em', borderRadius: '.9em .9em .3em .3em', background: '#0b1324' }} />
        ))}
      </div>

      {/* The camera's view of the plate */}
      <svg aria-hidden="true" viewBox="0 0 100 62.5" style={at(0, 0, 100, 62.5, { overflow: 'visible', animation: loop('plate-frame'), opacity: 0 })} fill="none">
        <path d="M 49.4 27.8 L 37.5 44.6" stroke="var(--sa)" strokeWidth="0.45" strokeLinecap="round" strokeDasharray="1.2 1.4" style={{ animation: 'dash-flow 1.2s linear infinite' }} />
      </svg>
      <div aria-hidden="true" style={at(26.2, 44.3, 12.6, 5.6, { animation: loop('plate-frame'), opacity: 0 })}>
        <i style={{ ...corner, left: 0, top: 0, borderLeftWidth: '.35em', borderTopWidth: '.35em' }} />
        <i style={{ ...corner, right: 0, top: 0, borderRightWidth: '.35em', borderTopWidth: '.35em' }} />
        <i style={{ ...corner, left: 0, bottom: 0, borderLeftWidth: '.35em', borderBottomWidth: '.35em' }} />
        <i style={{ ...corner, right: 0, bottom: 0, borderRightWidth: '.35em', borderBottomWidth: '.35em' }} />
        <i style={{ position: 'absolute', left: '.5em', right: '.5em', top: '.2em', height: '.35em', borderRadius: '.2em', background: 'var(--sa)', boxShadow: '0 0 1.2em .2em var(--sa)', animation: loop('plate-sweep', 'ease-in-out') }} />
      </div>

      {/* The arm, in front of the car, lifts once the plate is recognised */}
      <div
        aria-hidden="true"
        style={{
          ...at(13.6, 41.4, 37, 3.6),
          transformOrigin: '1.8em 50%',
          borderRadius: '1.8em',
          background: 'repeating-linear-gradient(90deg, var(--sa) 0 4.4em, #ffffff 4.4em 8.8em)',
          boxShadow: '0 .8em 1.6em -.8em color-mix(in oklab, var(--dv0) 60%, transparent), inset 0 0 0 .12em rgba(0,0,0,.08)',
          animation: loop('plate-arm', 'ease-in-out'),
        }}
      />
      <i aria-hidden="true" style={at(12.6, 40.6, 5.2, 5.2, { borderRadius: '50%', background: 'var(--dv)', boxShadow: 'inset 0 0 0 .5em var(--dv2)' })} />

      {/* Bluetooth: the phone can open the gate too */}
      <svg aria-hidden="true" viewBox="0 0 100 62.5" style={at(0, 0, 100, 62.5, { overflow: 'visible' })} fill="none">
        <path d="M 66 54 H 14 Q 10.5 54 10.5 50.5" stroke="var(--sa)" strokeWidth="0.55" strokeLinecap="round" strokeDasharray="1.6 2.4" style={{ animation: 'dash-flow 1.2s linear infinite' }} />
      </svg>
      <span style={at(32, 52, 13, 4, { display: 'grid', placeItems: 'center', borderRadius: 999, background: '#fff', boxShadow: `inset 0 0 0 .12em ${mist}` })}>
        <span dir="auto" style={{ fontSize: '1.5em', fontWeight: 600, color: ink }}>{s.bluetooth}</span>
      </span>

      {/* Plate recognised */}
      <div
        style={{
          ...at(41, 15, 24, 8.6),
          display: 'flex',
          alignItems: 'center',
          gap: '1.2em',
          padding: '0 1.6em',
          borderRadius: '1.8em',
          background: '#fff',
          boxShadow: `0 1.6em 3em -1.6em color-mix(in oklab, var(--dv0) 55%, transparent), inset 0 0 0 .12em ${mist}`,
          animation: loop('plate-chip', 'ease-out'),
        }}
      >
        <span style={{ display: 'grid', placeItems: 'center', width: '3.6em', height: '3.6em', borderRadius: '50%', background: '#34c98a', flex: 'none' }}>
          <svg viewBox="0 0 24 24" style={{ width: '2.2em', height: '2.2em' }} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span style={{ display: 'grid', gap: '.2em' }}>
          <span dir="ltr" style={{ fontSize: '1.8em', fontWeight: 800, color: ink, letterSpacing: '.03em' }}>{PLATE}</span>
          <span dir="auto" style={{ fontSize: '1.3em', color: muted, whiteSpace: 'nowrap' }}>{s.recognized}</span>
        </span>
      </div>

      {/* The phone: the manager's app */}
      <Device style={at(66, 4, 27, 55)} radius={4.6} bezel={1.1}>
        <i style={{ position: 'absolute', left: '50%', top: '1em', width: '7em', height: '2em', marginLeft: '-3.5em', borderRadius: '1em', background: 'var(--dv0)' }} />
        <div style={{ position: 'absolute', left: '1.8em', right: '1.8em', top: '4.6em', display: 'flex', alignItems: 'center', gap: '.8em' }}>
          <span style={{ display: 'flex', color: ink }}>
            <Mark className="h-[2.6em] w-[2.6em]" title="" />
          </span>
          <span style={{ fontSize: '1.8em', fontWeight: 700 }}>{s.app}</span>
        </div>

        <div style={{ position: 'absolute', left: '1.8em', right: '1.8em', top: '9.6em', padding: '1.2em 1.4em', borderRadius: '1.6em', background: '#fff', boxShadow: `inset 0 0 0 .12em ${mist}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '.6em' }}>
          <span dir="auto" style={{ fontSize: '1.7em', fontWeight: 600 }}>{s.gate}</span>
          <span style={{ position: 'relative', display: 'inline-grid', alignItems: 'center' }}>
            <span dir="auto" style={{ gridArea: '1 / 1', display: 'flex', alignItems: 'center', gap: '.45em', fontSize: '1.35em', color: muted, animation: loop('plate-off') }}>
              <i style={{ width: '.7em', height: '.7em', borderRadius: '50%', background: '#34c98a' }} />
              {s.connected}
            </span>
            <span dir="auto" style={{ gridArea: '1 / 1', display: 'flex', alignItems: 'center', gap: '.45em', fontSize: '1.35em', color: 'var(--sd)', fontWeight: 600, opacity: 0, animation: loop('plate-on') }}>
              <i style={{ width: '.7em', height: '.7em', borderRadius: '50%', background: 'var(--sa)' }} />
              {s.opening}
            </span>
          </span>
        </div>

        {/* Manual open, always available */}
        <div style={{ position: 'absolute', left: '50%', top: '17em', width: '12.4em', height: '12.4em', marginLeft: '-6.2em' }}>
          {[0, 1.5].map((d) => (
            <i key={d} style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '.3em solid var(--sa)', animation: 'ring 3s ease-out infinite', animationDelay: `${d}s`, opacity: 0 }} />
          ))}
          <i style={{ ...btnFill, position: 'absolute', inset: 0, borderRadius: '50%', display: 'grid', placeItems: 'center' }}>
            <svg viewBox="0 0 24 24" style={{ width: '5.4em', height: '5.4em' }} fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9.5" rx="2.6" />
              <path d="M8.2 11V8.4a3.8 3.8 0 0 1 7.3-1.5" />
              <circle cx="12" cy="15.7" r="1" fill="#fff" stroke="none" />
            </svg>
          </i>
        </div>
        <span style={{ position: 'absolute', left: 0, right: 0, top: '30.6em', display: 'grid', placeItems: 'center' }}>
          <span dir="auto" style={{ fontSize: '1.6em', fontWeight: 700 }}>{s.open}</span>
        </span>

        {/* Entries log: the new entry appears when the gate opens */}
        <div style={{ position: 'absolute', left: '1.8em', right: '1.8em', top: '35.2em', height: '14.4em', padding: '1.1em 1.2em', borderRadius: '1.6em', background: '#fff', boxShadow: `inset 0 0 0 .12em ${mist}` }}>
          <Txt left={1.2} top={.9} fs="1.35em" style={{ fontWeight: 700, color: muted }}>{s.entries}</Txt>
          <div style={{ position: 'absolute', left: '1.2em', right: '1.2em', top: '3.4em', height: '4.4em', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '1.1em', background: 'color-mix(in oklab, var(--sa) 10%, #fff)', boxShadow: 'inset 0 0 0 .18em color-mix(in oklab, var(--sa) 45%, transparent)', padding: '0 1em', animation: loop('plate-log', 'ease-out') }}>
            <Plate style={{ width: '9.2em', height: '2.8em' }} fs="1.35em" />
            <span dir="auto" style={{ display: 'flex', alignItems: 'center', gap: '.4em', fontSize: '1.3em', fontWeight: 700, color: '#1e9e66' }}>
              <svg viewBox="0 0 24 24" style={{ width: '1.1em', height: '1.1em' }} fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
              {s.allowed}
            </span>
          </div>
          <div style={{ position: 'absolute', left: '1.2em', right: '1.2em', top: '8.8em', height: '4.4em', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1em', opacity: 0.55 }}>
            <i style={{ width: '9.2em', height: '2.8em', borderRadius: '.45em', background: mist }} />
            <span dir="auto" style={{ fontSize: '1.3em', fontWeight: 600, color: muted }}>{s.allowed}</span>
          </div>
        </div>
      </Device>
    </div>
  )
}
