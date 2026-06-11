import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { sites } from '../data/sites'
import { landingThemes, type LandingTheme } from '../data/landingThemes'

const ease = [0.16, 1, 0.3, 1] as const
const YEAR = new Date().getFullYear()

function SiteCard({
  site,
  theme,
  index,
}: {
  site: (typeof sites)[number]
  theme: LandingTheme
  index: number
}) {
  const [hover, setHover] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index + 0.3, duration: 0.85, ease }}
    >
      <Link
        to={site.path}
        className="group block"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div
          className="relative overflow-hidden h-full transition-all duration-500"
          style={{
            background: theme.cardBg,
            backdropFilter: 'blur(12px)',
            border: `1px solid ${hover ? theme.cardHoverBorder : theme.cardBorder}`,
            borderRadius: theme.radius,
          }}
        >
          {/* preview banner — keeps each site's own accent, framed by the theme */}
          <div className="relative h-44 overflow-hidden" style={{ background: site.accent }}>
            <div
              className="absolute inset-0 opacity-40 mix-blend-soft-light"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.5), transparent 45%), radial-gradient(circle at 75% 75%, rgba(0,0,0,0.5), transparent 55%)',
              }}
            />
            <div
              className="absolute inset-3 pointer-events-none"
              style={{ border: '1px solid rgba(255,255,255,0.18)', borderRadius: theme.radius }}
            />
            <div
              className="absolute inset-0 flex items-center justify-center transition-opacity duration-500"
              style={{ background: 'rgba(0,0,0,0.35)', opacity: hover ? 1 : 0 }}
            >
              <span
                className="text-base tracking-[0.35em] text-white/90 uppercase"
                style={{ fontFamily: theme.fontHeading }}
              >
                Enter
              </span>
            </div>
          </div>

          {/* body */}
          <div className="p-6">
            <div
              className="text-[9px] tracking-[0.4em] uppercase mb-3"
              style={{ color: theme.accent, fontFamily: theme.fontBody }}
            >
              {site.id} · {site.createdAt}
            </div>

            <h2
              className="text-3xl leading-tight mb-2"
              style={{ color: theme.cardText, fontFamily: theme.fontHeading, fontWeight: 500 }}
            >
              {site.title}
            </h2>

            <p
              className="text-xs leading-relaxed mb-5"
              style={{ color: theme.cardMuted, fontFamily: theme.fontBody }}
            >
              {site.tagline}
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              {site.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[9px] tracking-[0.2em] uppercase"
                  style={{ color: theme.cardMuted, fontFamily: theme.fontBody }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* accent hairline at top */}
          <div
            className="absolute top-0 left-0 right-0 h-px transition-opacity duration-500"
            style={{ background: theme.accent, opacity: hover ? 0.8 : 0.25 }}
          />
        </div>
      </Link>
    </motion.div>
  )
}

function ThemeToggle({
  theme,
  setIndex,
  current,
}: {
  theme: LandingTheme
  setIndex: (i: number) => void
  current: number
}) {
  return (
    <div
      className="fixed top-5 right-5 z-30 flex items-center gap-3 px-4 py-2.5"
      style={{
        background: theme.cardBg,
        backdropFilter: 'blur(12px)',
        border: `1px solid ${theme.hairline}`,
        borderRadius: theme.radius === '0px' ? '0px' : '999px',
      }}
    >
      <span
        className="text-[10px] tracking-[0.25em] uppercase text-right"
        style={{ color: theme.accent, fontFamily: theme.fontBody, minWidth: 62 }}
      >
        {theme.label}
      </span>
      <span className="w-px h-3.5" style={{ background: theme.hairline }} />
      <div className="flex items-center gap-2">
        {landingThemes.map((t, i) => {
          const active = i === current
          return (
            <button
              key={t.id}
              onClick={() => setIndex(i)}
              title={t.label}
              aria-label={t.label}
              className="rounded-full transition-all duration-300 hover:scale-125"
              style={{
                width: active ? 11 : 8,
                height: active ? 11 : 8,
                background: t.dot,
                boxShadow: active ? `0 0 0 2px ${theme.pageBg}, 0 0 0 3px ${t.dot}` : 'none',
                opacity: active ? 1 : 0.45,
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

export default function Landing() {
  const [index, setIndex] = useState(0)
  const theme = landingThemes[index]
  const upper = theme.headingUpper ? 'uppercase' : 'none'

  // Sync body background + favicon to the active theme.
  useEffect(() => {
    document.body.style.background = theme.pageBg
    const link = document.querySelector("link[rel='icon']") as HTMLLinkElement | null
    if (link) link.href = `data:image/svg+xml,${encodeURIComponent(theme.faviconSvg)}`
    return () => {
      document.body.style.background = ''
    }
  }, [theme])

  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-700"
      style={{ background: theme.pageBg }}
    >
      {/* decorative glow */}
      <div className="fixed inset-0 pointer-events-none" style={{ background: theme.pageGradient }} />

      <ThemeToggle theme={theme} setIndex={setIndex} current={index} />

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-20">
        {/* header */}
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="inline-block w-6 h-px" style={{ background: theme.accent }} />
            <span
              className="text-[10px] tracking-[0.55em] uppercase"
              style={{ color: theme.accent, fontFamily: theme.fontBody }}
            >
              The Collection
            </span>
          </div>

          <h1 className="leading-[0.95] mb-8" style={{ fontFamily: theme.fontHeading }}>
            <span
              className={`block text-[clamp(3rem,9vw,6.5rem)] ${theme.headingItalic ? 'italic' : ''}`}
              style={{ color: theme.heading, fontWeight: 400, textTransform: upper }}
            >
              Experiments in
            </span>
            <span
              className="block text-[clamp(3rem,9vw,6.5rem)]"
              style={{ color: theme.accent, fontWeight: 600, letterSpacing: '0.01em', textTransform: upper }}
            >
              Immersive 3D
            </span>
          </h1>

          <p
            className="text-sm max-w-lg leading-relaxed"
            style={{ color: theme.text, fontFamily: theme.fontBody }}
          >
            A curated collection of interactive WebGL experiences — each one an exercise in
            cinematic motion, light, and atmosphere. Choose a world to step inside.
          </p>

          <div
            className="flex items-center gap-5 mt-8 text-[10px] tracking-[0.3em] uppercase"
            style={{ color: theme.muted, fontFamily: theme.fontBody }}
          >
            <span>
              <span style={{ color: theme.accent }}>{String(sites.length).padStart(2, '0')}</span>{' '}
              {sites.length === 1 ? 'Experience' : 'Experiences'}
            </span>
            <span style={{ color: theme.hairline }}>—</span>
            <span>Three.js · R3F</span>
          </div>
        </motion.header>

        {/* gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {sites.map((site, i) => (
            <SiteCard key={site.id} site={site} theme={theme} index={i} />
          ))}

          {/* coming soon placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * sites.length + 0.3, duration: 0.85, ease }}
            className="flex flex-col items-center justify-center min-h-[22rem] text-center p-6"
            style={{ border: `1px dashed ${theme.hairline}`, borderRadius: theme.radius }}
          >
            <div className="text-2xl mb-3" style={{ color: theme.muted, fontFamily: theme.fontHeading }}>
              +
            </div>
            <p
              className="text-[10px] tracking-[0.35em] uppercase"
              style={{ color: theme.muted, fontFamily: theme.fontBody }}
            >
              More worlds
            </p>
            <p
              className="text-[9px] tracking-[0.25em] uppercase mt-1.5"
              style={{ color: theme.hairline, fontFamily: theme.fontBody }}
            >
              In preparation
            </p>
          </motion.div>
        </div>

        {/* footer */}
        <footer
          className="mt-24 pt-8 flex items-center justify-between text-[10px] tracking-[0.3em] uppercase"
          style={{ borderTop: `1px solid ${theme.hairline}`, color: theme.muted, fontFamily: theme.fontBody }}
        >
          <span style={{ fontFamily: theme.fontHeading, fontSize: '13px', letterSpacing: '0.15em' }}>
            3D Web Lab
          </span>
          <span>{YEAR}</span>
        </footer>
      </div>
    </div>
  )
}
