import { useI18n } from '../i18n'
import { usePageMeta } from '../hooks/usePageMeta'
import { projects } from '../projects'
import { themes, themeStyle } from '../components/scenes/shared'
import { sceneFor } from '../components/scenes/registry'
import Container from '../components/Container'
import RevealText from '../components/RevealText'
import CtaBand from '../components/CtaBand'
import Button from '../components/Button'
import { Icon } from '../components/Icons'

const pick = (x, lang) => x?.[lang] ?? x?.en ?? ''

/** The Instagram button always shows. Without a link it is dimmed and does nothing; with one it opens in a new tab. */
function InstagramButton({ href, label, soon }) {
  const body = (
    <>
      <Icon name="instagram" className="size-[18px]" />
      {label}
    </>
  )
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title={soon}
        className="inline-flex h-12 cursor-not-allowed select-none items-center justify-center gap-2 rounded-full border border-line px-6 text-[15px] font-medium text-muted opacity-60"
      >
        {body}
        <span className="sr-only">{soon}</span>
      </span>
    )
  }
  return (
    <Button href={href} variant="secondary" target="_blank" rel="noopener noreferrer">
      {body}
    </Button>
  )
}

function ProjectCard({ project, index }) {
  const { t, lang } = useI18n()
  const w = t.work
  const Scene = sceneFor(project.scene)
  const theme = themes[project.theme] ? project.theme : 'bakery'
  const name = pick(project.name, lang)
  const flip = index % 2 === 1
  return (
    <article
      style={themeStyle(themes[theme])}
      className={`grid overflow-hidden rounded-[2rem] border border-line bg-surface ${flip ? 'lg:grid-cols-[7fr_5fr]' : 'lg:grid-cols-[5fr_7fr]'}`}
    >
      <div className={`spot spot-soft relative flex flex-col justify-center gap-7 p-7 sm:p-10 lg:p-12 ${flip ? 'lg:order-2' : ''}`}>
        <div>
          <div className="flex flex-wrap items-center gap-3 text-[15px] text-muted">
            <span>{pick(project.kind, lang)}</span>
            {project.status && (
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] text-fg"
                style={{ background: 'color-mix(in oklab, var(--sa) 11%, transparent)', boxShadow: 'inset 0 0 0 1px color-mix(in oklab, var(--sa) 32%, transparent)' }}
              >
                <i aria-hidden="true" className="size-1.5 rounded-full" style={{ background: 'var(--sa)' }} />
                {pick(project.status, lang)}
              </span>
            )}
          </div>
          <h2 dir="auto" className="mt-3 text-balance text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-[1.1] track-display">
            {name}
          </h2>
        </div>
        <p className="max-w-xl text-lg leading-relaxed text-muted">{pick(project.text, lang)}</p>
        <ul className="flex flex-wrap gap-2">
          {(project.points?.[lang] ?? project.points?.en ?? []).map((p) => (
            <li
              key={p}
              className="rounded-full px-3.5 py-1.5 text-[14px] leading-snug"
              style={{ background: 'color-mix(in oklab, var(--sa) 11%, transparent)', boxShadow: 'inset 0 0 0 1px color-mix(in oklab, var(--sa) 32%, transparent)' }}
            >
              {p}
            </li>
          ))}
        </ul>
        <div>
          <InstagramButton href={project.instagram} label={w.instagram} soon={w.soon} />
        </div>
      </div>
      <div
        className={`scene dots relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[400px] ${flip ? 'lg:order-1' : ''}`}
        style={{ backgroundColor: 'color-mix(in oklab, var(--sa) 9%, var(--c-surface-2))' }}
        role="img"
        aria-label={name}
      >
        <div className="absolute inset-x-0 top-1/2 aspect-[16/10] -translate-y-1/2">
          <Scene name={name} theme={theme} />
        </div>
      </div>
    </article>
  )
}

export default function Work() {
  usePageMeta('work')
  const { t } = useI18n()
  const w = t.work
  return (
    <>
      <section className="pb-14 pt-32 md:pb-20 md:pt-44">
        <Container>
          <RevealText as="h1" threshold={0.2} className="max-w-4xl text-balance text-[clamp(2.4rem,6vw,4.6rem)] font-semibold leading-display track-display">
            {w.title}
          </RevealText>
          <p className="mt-7 max-w-2xl text-xl leading-relaxed text-muted">{w.sub}</p>
        </Container>
      </section>

      <section className="pb-24 md:pb-32">
        <Container className="grid gap-8 md:gap-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
