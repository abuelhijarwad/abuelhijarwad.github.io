import { useI18n } from '../../i18n'
import { themes, themeStyle, at, Glow, Device, btnFill, ink, mist } from './shared'
import Browser, { Txt } from './Browser'

const muted = 'color-mix(in oklab, var(--dv) 62%, #fff)'
const CYCLE = '9s'
const loop = (name, ease = 'ease-in-out') => `${name} ${CYCLE} ${ease} infinite`

const prices = ['₪80', '₪220', '₪90']
const days = [12, 13, 14, 15, 16]
const slots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00']
const taken = new Set([0, 1, 2])
const chosen = 3

/** A salon's booking page and the owner's phone: the customer books, the booking shows up. One 9 s loop. */
export default function BookingScene() {
  const { t } = useI18n()
  const s = t.scene.salon
  const rows = [
    ['09:00', s.services[1]],
    ['10:00', s.services[2]],
    ['11:00', s.services[0]],
    ['12:00', s.services[0], true],
  ]
  return (
    <div className="scene-root absolute inset-0 overflow-hidden" dir="ltr" style={themeStyle(themes.queue)}>
      <Glow x={34} y={36} size={58} opacity={0.2} />
      <Glow x={84} y={50} size={34} opacity={0.14} />

      <Browser style={at(4, 9, 62, 42)}>
        {/* Site header */}
        <i style={{ position: 'absolute', left: '2.4em', top: '5.4em', width: '2.8em', height: '2.8em', borderRadius: '50%', ...btnFill }} />
        <Txt left={6.2} top={5.2} fs="2em" style={{ fontWeight: 700 }}>{s.name}</Txt>
        {[0, 1, 2].map((k) => (
          <i key={k} style={{ position: 'absolute', right: `${2.4 + k * 6}em`, top: '6.5em', width: '4.4em', height: '.9em', borderRadius: '.5em', background: mist }} />
        ))}
        <i style={{ position: 'absolute', left: 0, right: 0, top: '9.8em', height: '.12em', background: mist }} />

        {/* Services */}
        <Txt left={2.4} top={11.4} fs="1.9em" style={{ fontWeight: 700 }}>{s.title}</Txt>
        {s.services.map((name, i) => (
          <div
            key={name}
            style={{
              position: 'absolute',
              left: '2.4em',
              top: `${16.4 + i * 6.6}em`,
              width: '26em',
              height: '5.4em',
              borderRadius: '1.4em',
              padding: '0 1.6em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: i === 0 ? 'color-mix(in oklab, var(--sa) 9%, #fff)' : '#fff',
              boxShadow: i === 0 ? 'inset 0 0 0 .22em var(--sa)' : `inset 0 0 0 .12em ${mist}`,
            }}
          >
            <span dir="auto" style={{ fontSize: '1.7em', fontWeight: 600 }}>{name}</span>
            <span style={{ fontSize: '1.6em', color: muted, fontVariantNumeric: 'tabular-nums' }}>{prices[i]}</span>
          </div>
        ))}

        {/* Day and time */}
        {days.map((d, i) => (
          <span
            key={d}
            style={{
              position: 'absolute',
              left: `${31.6 + i * 5.8}em`,
              top: '11.6em',
              width: '4.8em',
              height: '5em',
              borderRadius: '1.2em',
              display: 'grid',
              placeItems: 'center',
              background: i === 1 ? 'var(--sa)' : '#fff',
              boxShadow: i === 1 ? 'none' : `inset 0 0 0 .12em ${mist}`,
            }}
          >
            <span style={{ fontSize: '1.7em', fontWeight: 700, color: i === 1 ? '#fff' : ink, fontVariantNumeric: 'tabular-nums' }}>{d}</span>
          </span>
        ))}
        {slots.map((time, i) => {
          const off = taken.has(i)
          const on = i === chosen
          return (
            <span
              key={time}
              style={{
                position: 'absolute',
                left: `${31.6 + (i % 3) * 9.7}em`,
                top: `${18.6 + Math.floor(i / 3) * 5.4}em`,
                width: '8.7em',
                height: '4.4em',
                borderRadius: '1.1em',
                display: 'grid',
                placeItems: 'center',
                background: on ? 'color-mix(in oklab, var(--sa) 12%, #fff)' : off ? 'color-mix(in oklab, var(--sm) 40%, #fff)' : '#fff',
                boxShadow: on ? 'inset 0 0 0 .22em var(--sa)' : `inset 0 0 0 .12em ${mist}`,
              }}
            >
              <span style={{ fontSize: '1.6em', fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: off ? 'color-mix(in oklab, var(--dv) 38%, #fff)' : on ? 'var(--sd)' : ink, textDecoration: off ? 'line-through' : 'none' }}>{time}</span>
            </span>
          )
        })}

        {/* Book */}
        <span style={{ position: 'absolute', left: '31.6em', top: '30.6em', width: '28em', height: '5.6em', borderRadius: '1.6em', display: 'grid', placeItems: 'center', ...btnFill, animation: loop('press') }}>
          <span style={{ gridArea: '1 / 1', display: 'grid' }}>
            <span dir="auto" style={{ gridArea: '1 / 1', fontSize: '1.8em', fontWeight: 700, color: '#fff', animation: loop('hide-open', 'linear') }}>{s.book}</span>
            <span dir="auto" style={{ gridArea: '1 / 1', fontSize: '1.8em', fontWeight: 700, color: '#fff', opacity: 0, animation: loop('show-open', 'linear') }}>{s.booked}</span>
          </span>
        </span>
      </Browser>

      {/* The owner's phone: the booking appears */}
      <Device style={at(71, 6, 23, 50)} radius={4.4} bezel={1.1}>
        <i style={{ position: 'absolute', left: '50%', top: '1em', width: '6.4em', height: '1.8em', marginLeft: '-3.2em', borderRadius: '1em', background: 'var(--dv0)' }} />
        <Txt left={1.8} top={4.6} fs="1.9em" style={{ fontWeight: 700 }}>{s.bookings}</Txt>
        <Txt left={1.8} top={8.6} fs="1.4em" style={{ color: muted }}>{s.tomorrow}</Txt>
        {rows.map(([time, name, fresh], i) => (
          <div
            key={time}
            style={{
              position: 'absolute',
              left: '1.6em',
              right: '1.6em',
              top: `${12 + i * 8}em`,
              height: '7em',
              borderRadius: '1.4em',
              padding: '0 1.3em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '.6em',
              background: fresh ? 'color-mix(in oklab, var(--sa) 10%, #fff)' : '#fff',
              boxShadow: fresh ? 'inset 0 0 0 .2em color-mix(in oklab, var(--sa) 50%, transparent)' : `inset 0 0 0 .12em ${mist}`,
              animation: fresh ? loop('gate-note', 'ease-out') : undefined,
            }}
          >
            <span style={{ display: 'grid', gap: '.2em' }}>
              <span style={{ fontSize: '1.8em', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{time}</span>
              <span dir="auto" style={{ fontSize: '1.4em', color: muted, whiteSpace: 'nowrap' }}>{name}</span>
            </span>
            {fresh && (
              <span dir="auto" style={{ borderRadius: 999, padding: '.35em .9em', background: 'var(--sa)', fontSize: '1.2em', fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>{s.new}</span>
            )}
          </div>
        ))}
      </Device>
    </div>
  )
}
