import { useI18n } from '../../i18n'
import { themes, themeStyle, at, Glow, Device, btnFill, ink, mist } from './shared'

const muted = 'color-mix(in oklab, var(--dv) 62%, #fff)'
const CYCLE = '9s'

// Quantities on the ordering screen, one per product. A tile with a quantity is highlighted.
const qty = [2, 1, 0, 3, 0, 0]

const stepper = {
  display: 'grid',
  placeItems: 'center',
  width: '2.4em',
  height: '2.4em',
  borderRadius: '50%',
}

/** The counter iPad, the small server, and the kitchen printer. One 9 s loop. */
export default function KhabbazScene() {
  const { t } = useI18n()
  const s = t.scene.khabbaz
  const products = t.scene.bakery.products
  const lines = qty.map((n, i) => [n, products[i]]).filter(([n]) => n > 0)
  return (
    <div className="scene-root absolute inset-0 overflow-hidden" dir="ltr" style={themeStyle(themes.bakery)}>
      <Glow x={30} y={36} size={58} opacity={0.2} />
      <Glow x={82} y={50} size={34} opacity={0.14} />

      {/* The ordering screen: one fixed screen, everything visible, no pictures */}
      <Device style={at(3, 10, 49, 41)} radius={3.4} bezel={1.1}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '5em', padding: '0 2em', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `.12em solid ${mist}`, background: '#fff' }}>
          <span dir="auto" style={{ fontSize: '1.9em', fontWeight: 700 }}>{s.order}</span>
          <span dir="auto" style={{ display: 'flex', alignItems: 'center', gap: '.5em', fontSize: '1.4em', color: muted }}>
            <i style={{ width: '.8em', height: '.8em', borderRadius: '50%', background: '#34c98a', animation: 'blink 1.8s ease-in-out infinite' }} />
            {s.connected}
          </span>
        </div>
        <div style={{ position: 'absolute', left: '1.8em', top: '6.8em', bottom: '1.8em', width: '30.2em', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gridTemplateRows: 'repeat(2,1fr)', gap: '1.1em' }}>
          {products.map((name, i) => {
            const on = qty[i] > 0
            return (
              <div
                key={name}
                style={{
                  background: '#fff',
                  borderRadius: '1.4em',
                  boxShadow: on ? 'inset 0 0 0 .22em var(--sa)' : `inset 0 0 0 .12em ${mist}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1em',
                }}
              >
                <span dir="auto" style={{ fontSize: '1.7em', fontWeight: 700 }}>{name}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '.6em' }}>
                  <i style={{ ...stepper, background: 'var(--ss)', color: 'var(--sd)' }}>
                    <span style={{ fontSize: '1.7em', fontWeight: 700, lineHeight: 1, fontStyle: 'normal' }}>−</span>
                  </i>
                  <span style={{ width: '1.8em', textAlign: 'center' }}>
                    <span style={{ fontSize: '1.8em', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: on ? 'var(--sd)' : muted }}>{qty[i]}</span>
                  </span>
                  <i style={{ ...stepper, ...btnFill, color: '#fff' }}>
                    <span style={{ fontSize: '1.7em', fontWeight: 700, lineHeight: 1, fontStyle: 'normal' }}>+</span>
                  </i>
                </span>
              </div>
            )
          })}
        </div>
        <div style={{ position: 'absolute', right: '1.8em', top: '6.8em', bottom: '1.8em', width: '11.4em', display: 'flex', flexDirection: 'column', gap: '1em' }}>
          <div style={{ flex: 1, background: '#fff', borderRadius: '1.4em', boxShadow: `inset 0 0 0 .12em ${mist}`, padding: '1.2em', display: 'grid', alignContent: 'start', gap: '.9em' }}>
            {lines.map(([n, name]) => (
              <span key={name} style={{ display: 'flex', justifyContent: 'space-between', gap: '.4em', fontSize: '1.3em' }}>
                <span dir="auto">{name}</span>
                <span style={{ color: muted, fontVariantNumeric: 'tabular-nums' }}>×{n}</span>
              </span>
            ))}
          </div>
          <span style={{ ...btnFill, display: 'grid', placeItems: 'center', height: '5.4em', borderRadius: '1.4em', animation: `press ${CYCLE} ease-in-out infinite` }}>
            <span dir="auto" style={{ fontSize: '1.6em', fontWeight: 700, color: '#fff' }}>{s.send}</span>
          </span>
        </div>
      </Device>

      {/* The shop's own network: iPad, small server, printer */}
      <svg aria-hidden="true" viewBox="0 0 100 62.5" style={at(0, 0, 100, 62.5, { overflow: 'visible' })} fill="none">
        <path d="M 52 30.5 H 55" stroke="var(--sa)" strokeWidth="0.55" strokeLinecap="round" strokeDasharray="1.2 1.4" style={{ animation: 'dash-flow 1.2s linear infinite' }} />
        <path d="M 66 30 C 70 30, 70 36, 70 40" stroke="var(--sa)" strokeWidth="0.55" strokeLinecap="round" strokeDasharray="1.2 1.4" style={{ animation: 'dash-flow 1.2s linear infinite' }} />
      </svg>
      <div aria-hidden="true" style={at(55, 26, 11, 9)}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '1.6em', background: 'linear-gradient(var(--dv2), var(--dv))', boxShadow: '0 2em 3em -1.6em color-mix(in oklab, var(--dv0) 70%, transparent), inset 0 0 0 .12em rgba(255,255,255,.12)' }} />
        <i style={{ position: 'absolute', left: '1.4em', top: '1.4em', width: '3.4em', height: '3.4em', borderRadius: '.6em', background: 'var(--dv0)', boxShadow: 'inset 0 0 0 .12em rgba(255,255,255,.18)' }} />
        <i style={{ position: 'absolute', left: '2.4em', top: '2.4em', width: '1.4em', height: '1.4em', borderRadius: '.3em', background: 'color-mix(in oklab, var(--sa) 60%, var(--dv0))' }} />
        {[0, 1, 2].map((k) => (
          <i key={k} style={{ position: 'absolute', right: '1.4em', top: `${1.6 + k * 1.9}em`, width: '1em', height: '1em', borderRadius: '50%', background: k === 1 ? '#34c98a' : 'var(--sa)', animation: 'blink 1.6s ease-in-out infinite', animationDelay: `${k * 0.35}s` }} />
        ))}
        <i style={{ position: 'absolute', left: '1.4em', right: '1.4em', bottom: '1.2em', height: '.8em', borderRadius: '.4em', background: 'rgba(255,255,255,.16)' }} />
      </div>
      <span style={at(53, 38, 14, 4, { display: 'grid', placeItems: 'center', borderRadius: 999, background: '#fff', boxShadow: `inset 0 0 0 .12em ${mist}` })}>
        <span dir="auto" style={{ fontSize: '1.4em', fontWeight: 600, color: ink, whiteSpace: 'nowrap' }}>{s.network}</span>
      </span>

      {/* Kitchen printer, with the order coming out right after the button is pressed */}
      <div style={at(72, 5, 24, 36, { overflow: 'hidden' })} aria-hidden="true">
        <div style={{ position: 'absolute', left: '3.5em', bottom: 0, width: '17em', height: '31em', animation: `ticket-print ${CYCLE} ease-in-out infinite`, animationDelay: '-2.7s' }}>
          <div
            style={{
              height: '100%',
              background: '#ffffff',
              color: ink,
              padding: '2.4em 1.6em 1.6em',
              boxShadow: '0 1em 3em -1em rgba(5,16,31,.35)',
              clipPath: 'polygon(0 0,5% 1.6%,10% 0,15% 1.6%,20% 0,25% 1.6%,30% 0,35% 1.6%,40% 0,45% 1.6%,50% 0,55% 1.6%,60% 0,65% 1.6%,70% 0,75% 1.6%,80% 0,85% 1.6%,90% 0,95% 1.6%,100% 0,100% 100%,0 100%)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 700 }}>
              <span dir="auto" style={{ fontSize: '1.9em' }}>{s.kitchen}</span>
              <span style={{ fontSize: '2.2em', fontVariantNumeric: 'tabular-nums' }}>#24</span>
            </div>
            <div style={{ marginTop: '1.4em', borderTop: `.2em dashed ${mist}` }} />
            <div style={{ marginTop: '1.4em', display: 'grid', gap: '1.2em' }}>
              {lines.map(([n, name]) => (
                <div key={name} style={{ display: 'flex', gap: '.8em', fontSize: '1.5em', fontWeight: 600 }}>
                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>{n}×</span>
                  <span dir="auto">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={at(68, 40, 28, 13)} aria-hidden="true">
        <div style={{ position: 'absolute', inset: 0, borderRadius: '2.4em', background: 'linear-gradient(var(--dv2),var(--dv))', boxShadow: '0 3em 5em -2em color-mix(in oklab, var(--dv0) 75%, transparent), inset 0 0 0 .12em rgba(255,255,255,.12)' }} />
        <div style={{ position: 'absolute', left: '2.5em', right: '2.5em', top: '.9em', height: '1.1em', borderRadius: '.6em', background: 'var(--dv0)' }} />
        <i style={{ position: 'absolute', right: '2.4em', bottom: '2em', width: '1em', height: '1em', borderRadius: '50%', background: '#34c98a', animation: 'blink 1.8s ease-in-out infinite' }} />
        <i style={{ position: 'absolute', left: '2.4em', bottom: '2em', width: '5em', height: '.9em', borderRadius: '.5em', background: 'rgba(255,255,255,.14)' }} />
      </div>
    </div>
  )
}
