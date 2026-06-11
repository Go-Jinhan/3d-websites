import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { sites } from '../data/sites'
import { landingThemes, type LandingTheme } from '../data/landingThemes'

const ease = [0.16, 1, 0.3, 1] as const
const YEAR = new Date().getFullYear()

// Fixed theme: vaporwave.
const theme = landingThemes.find((t) => t.id === 'vaporwave') as LandingTheme

// Korean type
const KO_DISPLAY = "'Black Han Sans', 'Noto Sans KR', sans-serif"
const KO_SANS = "'Noto Sans KR', sans-serif"

// ─────────────────────────── Decorative background ───────────────────────────
function VaporBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* sunset glow */}
      <div className="absolute inset-0" style={{ background: theme.pageGradient }} />
      {/* the "sun" */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-[8%] w-72 h-72 rounded-full opacity-40 blur-2xl"
        style={{ background: 'radial-gradient(circle, #ff71ce 0%, #ff8e7a 45%, transparent 70%)' }}
      />
      {/* perspective floor grid */}
      <div className="absolute bottom-0 left-0 right-0 h-[46vh]" style={{ perspective: '320px' }}>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(1,205,254,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,113,206,0.45) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            transform: 'rotateX(62deg) scale(2.4)',
            transformOrigin: 'center bottom',
            maskImage: 'linear-gradient(transparent, #000 55%)',
            WebkitMaskImage: 'linear-gradient(transparent, #000 55%)',
          }}
        />
      </div>
    </div>
  )
}

// ─────────────────────────────── Site card ───────────────────────────────
function SiteCard({ site, index }: { site: (typeof sites)[number]; index: number }) {
  const [hover, setHover] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12 * index + 0.4, duration: 0.85, ease }}
    >
      <Link
        to={site.path}
        className="group block"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div
          className="relative overflow-hidden flex flex-col md:flex-row transition-all duration-500"
          style={{
            background: theme.cardBg,
            backdropFilter: 'blur(14px)',
            border: `1px solid ${hover ? theme.cardHoverBorder : theme.cardBorder}`,
            borderRadius: theme.radius,
            boxShadow: hover ? '0 20px 60px -20px rgba(255,113,206,0.4)' : 'none',
          }}
        >
          {/* ── left: preview + prompt-on-hover ── */}
          <div className="relative md:w-[46%] h-60 md:h-auto md:min-h-[19rem] overflow-hidden" style={{ background: site.accent }}>
            <div
              className="absolute inset-0 opacity-40 mix-blend-soft-light"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.5), transparent 45%), radial-gradient(circle at 75% 75%, rgba(0,0,0,0.5), transparent 55%)',
              }}
            />
            <div className="absolute inset-3 pointer-events-none" style={{ border: '1px solid rgba(255,255,255,0.2)', borderRadius: theme.radius }} />

            {/* prompt overlay */}
            <div
              className="absolute inset-0 flex flex-col p-5 transition-opacity duration-500 overflow-y-auto"
              style={{ background: 'rgba(18, 7, 38, 0.94)', opacity: hover ? 1 : 0 }}
            >
              <div
                className="text-[9px] tracking-[0.4em] uppercase mb-3 shrink-0"
                style={{ color: theme.accent, fontFamily: theme.fontBody }}
              >
                Prompt · 프롬프트
              </div>
              <p
                className="text-[11px] leading-relaxed mb-3"
                style={{ color: '#e8d5f5', fontFamily: theme.fontBody }}
              >
                “{site.prompt.en}”
              </p>
              <div className="h-px w-full mb-3 shrink-0" style={{ background: 'rgba(255,113,206,0.3)' }} />
              <p className="text-[11px] leading-relaxed" style={{ color: '#c9a8e6', fontFamily: KO_SANS }}>
                {site.prompt.ko}
              </p>
            </div>
          </div>

          {/* ── right: info ── */}
          <div className="flex-1 p-7 flex flex-col">
            <div
              className="text-[10px] tracking-[0.35em] uppercase mb-4"
              style={{ color: theme.accent, fontFamily: theme.fontBody }}
            >
              {String(index + 1).padStart(2, '0')} · {site.createdAt.replace(/-/g, '.')}
            </div>

            <h2
              className="text-3xl md:text-4xl leading-none mb-1 uppercase"
              style={{ color: theme.cardText, fontFamily: theme.fontHeading, fontWeight: 700, letterSpacing: '-0.01em' }}
            >
              {site.title}
            </h2>
            <div className="text-lg mb-4" style={{ color: theme.accent, fontFamily: KO_DISPLAY }}>
              {site.titleKo}
            </div>

            <p className="text-[13px] leading-relaxed mb-6" style={{ color: theme.cardMuted, fontFamily: KO_SANS }}>
              {site.taglineKo}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {site.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[9px] tracking-[0.15em] uppercase px-2.5 py-1 rounded-full"
                  style={{
                    color: theme.cardText,
                    fontFamily: theme.fontBody,
                    background: 'rgba(255,113,206,0.12)',
                    border: '1px solid rgba(255,113,206,0.25)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between">
              <span
                className="text-[10px] tracking-[0.2em] transition-opacity duration-300"
                style={{ color: theme.muted, fontFamily: KO_SANS, opacity: hover ? 0 : 1 }}
              >
                ↗ 호버하면 프롬프트가 보여요
              </span>
              <span
                className="text-xs tracking-[0.3em] uppercase"
                style={{ color: theme.accent, fontFamily: theme.fontBody }}
              >
                Enter →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

// ─────────────────────────────── Page ───────────────────────────────
export default function Landing() {
  useEffect(() => {
    document.body.style.background = theme.pageBg
    const link = document.querySelector("link[rel='icon']") as HTMLLinkElement | null
    if (link) link.href = `data:image/svg+xml,${encodeURIComponent(theme.faviconSvg)}`
    return () => {
      document.body.style.background = ''
    }
  }, [])

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden" style={{ background: theme.pageBg }}>
      <VaporBackground />

      {/* top bar */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
        className="relative z-10 max-w-6xl mx-auto px-8 pt-8 flex items-center justify-between"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rotate-45" style={{ background: theme.accent }} />
          <span
            className="text-xs tracking-[0.3em] uppercase"
            style={{ color: theme.heading, fontFamily: theme.fontHeading, fontWeight: 700 }}
          >
            3D Web Lab
          </span>
        </div>
        <span className="text-[11px] tracking-[0.1em]" style={{ color: theme.text, fontFamily: KO_SANS }}>
          3D 웹 실험실
        </span>
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-16">
        {/* hero */}
        <header className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <span className="inline-block w-8 h-px" style={{ background: theme.accent }} />
            <span
              className="text-[10px] tracking-[0.5em] uppercase"
              style={{ color: theme.accent, fontFamily: theme.fontBody }}
            >
              The Collection · 컬렉션
            </span>
            <span className="inline-block w-8 h-px" style={{ background: theme.accent }} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 1, ease }}
            className="leading-[0.92] mb-7"
          >
            <span
              className="block text-[clamp(2.6rem,8vw,5.5rem)] uppercase"
              style={{
                fontFamily: theme.fontHeading,
                fontWeight: 700,
                background: 'linear-gradient(135deg, #ff71ce 0%, #ffae8e 45%, #01cdfe 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Immersive 3D
            </span>
            <span
              className="block text-[clamp(2.4rem,7.5vw,5rem)] mt-1"
              style={{ color: theme.heading, fontFamily: KO_DISPLAY, textShadow: '0 0 30px rgba(255,113,206,0.5)' }}
            >
              몰입형 3D 실험실
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-sm max-w-xl mx-auto leading-relaxed"
            style={{ color: theme.text, fontFamily: KO_SANS }}
          >
            인터랙티브 WebGL로 빚어낸 3D 웹 experience 컬렉션입니다. 각 작품은 시네마틱한 모션과
            빛, 분위기를 실험합니다. 카드를 <span style={{ color: theme.accent }}>호버</span>하면 제작에
            사용한 프롬프트를 한·영으로 볼 수 있어요.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="flex items-center justify-center gap-4 mt-7 text-[10px] tracking-[0.25em] uppercase"
            style={{ color: theme.muted, fontFamily: theme.fontBody }}
          >
            <span>
              작품 <span style={{ color: theme.accent }}>{String(sites.length).padStart(2, '0')}</span>
            </span>
            <span style={{ color: theme.hairline }}>✦</span>
            <span>Three.js · React Three Fiber</span>
          </motion.div>
        </header>

        {/* gallery — stacked wide cards */}
        <div className="flex flex-col gap-6">
          {sites.map((site, i) => (
            <SiteCard key={site.id} site={site} index={i} />
          ))}

          {/* coming soon */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 * sites.length + 0.4, duration: 0.85, ease }}
            className="flex items-center justify-center gap-3 py-10 text-center"
            style={{ border: `1px dashed ${theme.hairline}`, borderRadius: theme.radius }}
          >
            <span className="text-xl" style={{ color: theme.accent, fontFamily: theme.fontHeading }}>
              +
            </span>
            <span className="text-[11px] tracking-[0.3em] uppercase" style={{ color: theme.muted, fontFamily: theme.fontBody }}>
              More worlds
            </span>
            <span className="text-[12px]" style={{ color: theme.muted, fontFamily: KO_SANS }}>
              다음 작품 준비 중
            </span>
          </motion.div>
        </div>

        {/* footer */}
        <footer
          className="mt-20 pt-7 flex items-center justify-between text-[10px] tracking-[0.25em] uppercase"
          style={{ borderTop: `1px solid ${theme.hairline}`, color: theme.muted, fontFamily: theme.fontBody }}
        >
          <span style={{ fontFamily: theme.fontHeading, fontWeight: 700, fontSize: '12px' }}>3D Web Lab</span>
          <span>{YEAR}</span>
        </footer>
      </div>
    </div>
  )
}
