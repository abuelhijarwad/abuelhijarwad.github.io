import { useI18n } from '../../i18n'
import { themes, themeStyle, at, Glow, Device, btnFill, ink, mist } from './shared'
import Browser, { Txt } from './Browser'

const muted = 'color-mix(in oklab, var(--dv) 62%, #fff)'
const CYCLE = '9s'
const loop = (name, ease = 'ease-in-out') => `${name} ${CYCLE} ${ease} infinite`

const prices = ['₪89', '₪59', '₪79', '₪120', '₪49', '₪39']
// Product pictures: a soft tint and a simple shape each.
const tints = ['var(--ss)', 'color-mix(in oklab, var(--sa) 22%, #fff)', 'color-mix(in oklab, var(--sa) 12%, #fff)', 'color-mix(in oklab, var(--sa) 30%, #fff)', 'var(--ss)', 'color-mix(in oklab, var(--sa) 18%, #fff)']
const shapes = [
  { width: '4em', height: '3.4em', borderRadius: '.7em' },
  { width: '4.6em', height: '2.2em', borderRadius: '2.3em 2.3em .5em .5em' },
  { width: '3.2em', height: '3.6em', borderRadius: '.5em .5em 1.2em 1.2em' },
  { width: '4.6em', height: '3.6em', borderRadius: '1.2em .6em 1.2em .6em' },
  { width: '2.2em', height: '4.4em', borderRadius: '1em' },
  { width: '3.4em', height: '4em', borderRadius: '.4em' },
]

/** An online store and the owner's phone: the customer orders, the order arrives. One 9 s loop. */
export default function ShopScene() {
  const { t } = useI18n()
  const s = t.scene.shop
  return (
    <div className="scene-root absolute inset-0 overflow-hidden" dir="ltr" style={themeStyle(themes.retail)}>
      <Glow x={34} y={36} size={58} opacity={0.2} />
      <Glow x={84} y={50} size={34} opacity={0.14} />

      <Browser style={at(4, 9, 62, 42)}>
        {/* Store header */}
        <i style={{ position: 'absolute', left: '2.4em', top: '5.4em', width: '2.8em', height: '2.8em', borderRadius: '.8em', ...btnFill }} />
        <Txt left={6.2} top={5.2} fs="2em" style={{ fontWeight: 700 }}>{s.name}</Txt>
        <i style={{ position: 'absolute', left: '20em', top: '5.5em', width: '24em', height: '2.8em', borderRadius: 999, background: 'color-mix(in oklab, var(--sm) 45%, #fff)' }} />
        <svg viewBox="0 0 24 24" style={{ position: 'absolute', left: '52.4em', top: '5.3em', width: '3.2em', height: '3.2em' }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 4.5h2.2l2 11h9.6l1.9-7.6H7" />
          <circle cx="9.5" cy="19" r="1.2" />
          <circle cx="16.5" cy="19" r="1.2" />
        </svg>
        <span style={{ position: 'absolute', left: '55em', top: '4.6em', width: '2em', height: '2em', borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--sa)' }}>
          <span style={{ fontSize: '1.3em', fontWeight: 700, color: '#fff' }}>2</span>
        </span>
        <i style={{ position: 'absolute', left: 0, right: 0, top: '9.8em', height: '.12em', background: mist }} />

        {/* Products */}
        {s.products.map((name, i) => (
          <div key={name} style={{ position: 'absolute', left: `${2.4 + (i % 3) * 12.4}em`, top: `${11.8 + Math.floor(i / 3) * 14.2}em`, width: '11.2em', height: '13.2em', borderRadius: '1.4em', background: '#fff', boxShadow: `inset 0 0 0 .12em ${mist}`, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '7.6em', background: tints[i], display: 'grid', placeItems: 'center' }}>
              <i style={{ ...shapes[i], background: i % 2 ? 'var(--sd)' : 'var(--sa)', boxShadow: 'inset 0 .3em 0 rgba(255,255,255,.28)' }} />
            </div>
            <Txt left={1.1} top={8.2} fs="1.5em" style={{ fontWeight: 600 }}>{name}</Txt>
            <Txt left={1.1} top={10.8} fs="1.4em" dir="ltr" style={{ color: muted, fontVariantNumeric: 'tabular-nums' }}>{prices[i]}</Txt>
          </div>
        ))}

        {/* Cart */}
        <div style={{ position: 'absolute', left: '40.4em', top: '11.8em', width: '19.2em', height: '27.4em', borderRadius: '1.6em', background: 'var(--sp)', boxShadow: `inset 0 0 0 .12em ${mist}` }}>
          <Txt left={1.4} top={1.2} fs="1.7em" style={{ fontWeight: 700 }}>{s.cart}</Txt>
          {[[s.products[0], '×1', '₪89'], [s.products[2], '×2', '₪158']].map(([name, n, p], i) => (
            <div key={name} style={{ position: 'absolute', left: '1.4em', right: '1.4em', top: `${5.6 + i * 3.6}em`, display: 'flex', justifyContent: 'space-between', gap: '.5em' }}>
              <span dir="auto" style={{ fontSize: '1.35em' }}>{name} <span style={{ color: muted }}>{n}</span></span>
              <span style={{ fontSize: '1.35em', color: muted, fontVariantNumeric: 'tabular-nums' }}>{p}</span>
            </div>
          ))}
          <i style={{ position: 'absolute', left: '1.4em', right: '1.4em', top: '13.2em', height: '.14em', background: mist }} />
          <div style={{ position: 'absolute', left: '1.4em', right: '1.4em', top: '14.4em', display: 'flex', justifyContent: 'space-between' }}>
            <span dir="auto" style={{ fontSize: '1.5em', fontWeight: 700 }}>{s.total}</span>
            <span style={{ fontSize: '1.5em', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>₪247</span>
          </div>
          <span style={{ position: 'absolute', left: '1.4em', right: '1.4em', bottom: '1.4em', height: '5.2em', borderRadius: '1.4em', display: 'grid', placeItems: 'center', ...btnFill, animation: loop('press') }}>
            <span style={{ gridArea: '1 / 1', display: 'grid' }}>
              <span dir="auto" style={{ gridArea: '1 / 1', fontSize: '1.7em', fontWeight: 700, color: '#fff', animation: loop('hide-open', 'linear') }}>{s.order}</span>
              <span dir="auto" style={{ gridArea: '1 / 1', fontSize: '1.7em', fontWeight: 700, color: '#fff', opacity: 0, animation: loop('show-open', 'linear') }}>{s.sent}</span>
            </span>
          </span>
        </div>
      </Browser>

      {/* The owner's phone: the order arrives */}
      <Device style={at(71, 6, 23, 50)} radius={4.4} bezel={1.1}>
        <i style={{ position: 'absolute', left: '50%', top: '1em', width: '6.4em', height: '1.8em', marginLeft: '-3.2em', borderRadius: '1em', background: 'var(--dv0)' }} />
        <Txt left={1.8} top={4.6} fs="1.9em" style={{ fontWeight: 700 }}>{s.orders}</Txt>
        {[['#125', '₪156'], ['#126', '₪89'], ['#127', '₪118'], ['#128', '₪247', true]].map(([id, total, fresh], i) => (
          <div
            key={id}
            style={{
              position: 'absolute',
              left: '1.6em',
              right: '1.6em',
              top: `${10 + i * 8.4}em`,
              height: '7.4em',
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
              <span style={{ fontSize: '1.8em', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{id}</span>
              <span style={{ fontSize: '1.4em', color: muted, fontVariantNumeric: 'tabular-nums' }}>{total}</span>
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
