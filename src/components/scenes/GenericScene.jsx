import { themes, themeStyle, at, Glow, Device, btnFill, mist } from './shared'

const muted = 'color-mix(in oklab, var(--dv) 62%, #fff)'

/**
 * The picture used for a project that has no scene of its own yet: a screen and a phone
 * in the project's colours, with its name on the screen. See src/projects.js for how to
 * give a project its own drawing later.
 */
export default function GenericScene({ name = '', theme = 'bakery' }) {
  return (
    <div className="scene-root absolute inset-0 overflow-hidden" dir="ltr" style={themeStyle(themes[theme] ?? themes.bakery)}>
      <Glow x={36} y={38} size={58} opacity={0.2} />
      <Glow x={82} y={44} size={32} opacity={0.14} />

      <Device style={at(5, 7, 60, 44)} radius={3.4} bezel={1.1}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '6em', padding: '0 2.4em', display: 'flex', alignItems: 'center', gap: '1em', background: '#fff', borderBottom: `.12em solid ${mist}` }}>
          <i style={{ width: '1.2em', height: '1.2em', borderRadius: '50%', background: 'var(--sa)', animation: 'blink 1.8s ease-in-out infinite' }} />
          <span dir="auto" style={{ fontSize: '2.2em', fontWeight: 700 }}>{name}</span>
        </div>
        <div style={{ position: 'absolute', left: '2.4em', right: '2.4em', top: '8.4em', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.4em' }}>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{ height: '9em', borderRadius: '1.4em', background: '#fff', boxShadow: `inset 0 0 0 .12em ${mist}`, padding: '1.4em' }}>
              <i style={{ display: 'block', width: '55%', height: '.9em', borderRadius: '.5em', background: mist }} />
              <i style={{ display: 'block', marginTop: '1.2em', width: `${[70, 46, 58][k]}%`, height: '2.2em', borderRadius: '.6em', background: k === 0 ? 'var(--sa)' : 'var(--ss)' }} />
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', left: '2.4em', right: '2.4em', top: '19.8em', display: 'grid', gap: '1.1em' }}>
          {[88, 72, 80].map((w, k) => (
            <i key={k} style={{ display: 'block', width: `${w}%`, height: '1.3em', borderRadius: '.7em', background: k === 0 ? 'var(--ss)' : mist }} />
          ))}
        </div>
        <span style={{ ...at(0, 0), left: 'auto', right: '2.4em', bottom: '2.2em', top: 'auto', ...btnFill, width: '14em', height: '4.6em', borderRadius: 999, animation: 'press 9s ease-in-out infinite' }} />
      </Device>

      <div style={{ ...at(70, 14, 22, 40), animation: 'floaty 6s ease-in-out infinite' }}>
        <Device style={{ position: 'absolute', inset: 0 }} radius={4} bezel={1}>
          <i style={{ position: 'absolute', left: '50%', top: '1em', width: '6em', height: '1.6em', marginLeft: '-3em', borderRadius: '1em', background: 'var(--dv0)' }} />
          <span style={{ ...at(0, 0), left: '50%', top: '12em', width: '11em', height: '11em', marginLeft: '-5.5em', borderRadius: '50%', display: 'grid', placeItems: 'center', ...btnFill }}>
            <span style={{ fontSize: '5em', fontWeight: 700, color: '#fff', lineHeight: 1 }}>{Array.from(name.trim())[0] ?? ''}</span>
          </span>
          <i style={{ ...at(0, 0), left: '2em', right: '2em', top: '28em', height: '1.1em', borderRadius: '.6em', background: mist }} />
          <i style={{ ...at(0, 0), left: '5em', right: '5em', top: '31em', height: '1.1em', borderRadius: '.6em', background: mist }} />
        </Device>
      </div>
    </div>
  )
}
