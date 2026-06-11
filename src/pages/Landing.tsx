import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { sites } from '../data/sites'
import { landingThemes, type LandingTheme } from '../data/landingThemes'

const ease = [0.16, 1, 0.3, 1] as const
const YEAR = new Date().getFullYear()

// Fixed theme: vaporwave.
const theme = landingThemes.find((t) => t.id === 'vaporwave') as LandingTheme

const KO_DISPLAY = "'Black Han Sans', 'Noto Sans KR', sans-serif"
const KO_SANS = "'Noto Sans KR', sans-serif"

// ─────────────────── Click burst (firework) ───────────────────
const BURST_MAIN = 30
const BURST_SPARK = 20
const BURST_COLORS = ['#ff71ce', '#01cdfe', '#fffb96', '#ff8e7a', '#b967ff', '#ffffff']

function Burst({ x, y }: { x: number; y: number }) {
  return (
    <div className="fixed z-50 pointer-events-none" style={{ left: x, top: y }}>
      {/* central flash */}
      <motion.span
        className="absolute rounded-full"
        style={{
          width: 26,
          height: 26,
          marginLeft: -13,
          marginTop: -13,
          background: 'radial-gradient(circle, #ffffff, #ff71ce 55%, transparent 75%)',
        }}
        initial={{ scale: 0, opacity: 1 }}
        animate={{ scale: 3.2, opacity: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />

      {/* double shockwave */}
      <motion.span
        className="absolute rounded-full"
        style={{ width: 10, height: 10, marginLeft: -5, marginTop: -5, border: '2px solid #ff71ce' }}
        initial={{ scale: 0, opacity: 0.9 }}
        animate={{ scale: 11, opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
      <motion.span
        className="absolute rounded-full"
        style={{ width: 10, height: 10, marginLeft: -5, marginTop: -5, border: '1.5px solid #01cdfe' }}
        initial={{ scale: 0, opacity: 0.7 }}
        animate={{ scale: 8, opacity: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut', delay: 0.08 }}
      />

      {/* main particles — radial blast with gravity fall */}
      {Array.from({ length: BURST_MAIN }).map((_, i) => {
        const angle = (i / BURST_MAIN) * Math.PI * 2 + (i % 3) * 0.08
        const dist = 64 + (i % 6) * 20
        const grav = 36 + (i % 4) * 16
        const size = 4 + (i % 4) * 2
        const color = BURST_COLORS[i % BURST_COLORS.length]
        const dx = Math.cos(angle) * dist
        const dy = Math.sin(angle) * dist
        return (
          <motion.span
            key={`m${i}`}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              marginLeft: -size / 2,
              marginTop: -size / 2,
              background: color,
              boxShadow: `0 0 8px ${color}`,
            }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: [0, dx, dx], y: [0, dy, dy + grav], opacity: [1, 1, 0], scale: [1, 0.9, 0.2] }}
            transition={{ duration: 1, times: [0, 0.6, 1], ease: 'easeOut' }}
          />
        )
      })}

      {/* fast inner sparks */}
      {Array.from({ length: BURST_SPARK }).map((_, i) => {
        const angle = (i / BURST_SPARK) * Math.PI * 2 + 0.25
        const dist = 26 + (i % 5) * 22
        const color = BURST_COLORS[(i + 2) % BURST_COLORS.length]
        return (
          <motion.span
            key={`s${i}`}
            className="absolute rounded-full"
            style={{ width: 3, height: 3, marginLeft: -1.5, marginTop: -1.5, background: color, boxShadow: `0 0 5px ${color}` }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, opacity: [1, 1, 0], scale: 0.2 }}
            transition={{ duration: 0.5, times: [0, 0.7, 1], ease: 'easeOut' }}
          />
        )
      })}
    </div>
  )
}

// ─────────────────── Cursor glow that trails the pointer ───────────────────
function CursorGlow({
  x,
  y,
  pressed,
}: {
  x: MotionValue<number>
  y: MotionValue<number>
  pressed: boolean
}) {
  const sx = useSpring(x, { stiffness: 220, damping: 26 })
  const sy = useSpring(y, { stiffness: 220, damping: 26 })
  return (
    <motion.div
      className="fixed top-0 left-0 w-[440px] h-[440px] rounded-full pointer-events-none z-0 hidden md:block"
      style={{
        x: sx,
        y: sy,
        translateX: '-50%',
        translateY: '-50%',
        background:
          'radial-gradient(circle, rgba(255,113,206,0.20), rgba(1,205,254,0.10) 42%, transparent 70%)',
        filter: 'blur(24px)',
      }}
      animate={{ scale: pressed ? 0.7 : 1, opacity: pressed ? 0.9 : 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    />
  )
}

// ─────────────────── Decorative background (parallax) ───────────────────
function VaporBackground({ nx, ny }: { nx: MotionValue<number>; ny: MotionValue<number> }) {
  const sunX = useSpring(useTransform(nx, (v) => v * -22), { stiffness: 50, damping: 20 })
  const sunY = useSpring(useTransform(ny, (v) => v * -16), { stiffness: 50, damping: 20 })
  const gridX = useSpring(useTransform(nx, (v) => v * -14), { stiffness: 40, damping: 22 })

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0" style={{ background: theme.pageGradient }} />
      {/* sun */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 top-[6%] w-80 h-80 rounded-full opacity-35 blur-2xl"
        style={{
          x: sunX,
          y: sunY,
          background: 'radial-gradient(circle, #ff71ce 0%, #ff8e7a 45%, transparent 70%)',
        }}
      />
      {/* perspective floor grid */}
      <div className="absolute bottom-0 left-0 right-0 h-[42vh]" style={{ perspective: '340px' }}>
        <motion.div
          className="absolute inset-0"
          style={{
            x: gridX,
            backgroundImage:
              'linear-gradient(rgba(1,205,254,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,113,206,0.35) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            transform: 'rotateX(64deg) scale(2.6)',
            transformOrigin: 'center bottom',
            maskImage: 'linear-gradient(transparent, #000 60%)',
            WebkitMaskImage: 'linear-gradient(transparent, #000 60%)',
          }}
        />
      </div>
    </div>
  )
}

// ─────────────────────────── Site card (tilts) ───────────────────────────
function SiteCard({ site, index }: { site: (typeof sites)[number]; index: number }) {
  const [hover, setHover] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyPrompt = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard.writeText(`${site.prompt.en}\n\n[한글]\n${site.prompt.ko}`)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 18 })
  const sry = useSpring(ry, { stiffness: 200, damping: 18 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    ry.set(px * 9)
    rx.set(-py * 9)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
    setHover(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index + 0.35, duration: 0.8, ease }}
    >
      <Link to={site.path} className="block">
        <motion.div
          onMouseMove={handleMove}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={reset}
          whileTap={{ scale: 0.97 }}
          style={{
            rotateX: srx,
            rotateY: sry,
            transformPerspective: 900,
            background: theme.cardBg,
            backdropFilter: 'blur(14px)',
            border: `1px solid ${hover ? theme.cardHoverBorder : theme.cardBorder}`,
            borderRadius: theme.radius,
            boxShadow: hover ? '0 24px 60px -24px rgba(255,113,206,0.45)' : 'none',
          }}
          className="relative overflow-hidden transition-shadow duration-500"
        >
          {/* preview banner + prompt-on-hover */}
          <div className="relative h-48 overflow-hidden" style={{ background: site.accent }}>
            <div
              className="absolute inset-0 opacity-40 mix-blend-soft-light"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.5), transparent 45%), radial-gradient(circle at 75% 75%, rgba(0,0,0,0.5), transparent 55%)',
              }}
            />
            <div
              className="absolute inset-3 pointer-events-none"
              style={{ border: '1px solid rgba(255,255,255,0.2)', borderRadius: theme.radius }}
            />
            {/* hover hint */}
            <div
              className="absolute inset-0 flex items-center justify-center transition-opacity duration-500"
              style={{ background: 'rgba(18, 7, 38, 0.4)', opacity: hover ? 1 : 0 }}
            >
              <span
                className="text-sm tracking-[0.4em] uppercase text-white/90"
                style={{ fontFamily: theme.fontHeading, fontWeight: 700 }}
              >
                Enter →
              </span>
            </div>
          </div>

          {/* info */}
          <div className="p-5">
            <div
              className="text-[10px] tracking-[0.3em] uppercase mb-3"
              style={{ color: theme.accent, fontFamily: theme.fontBody }}
            >
              {String(index + 1).padStart(2, '0')} · {site.createdAt.replace(/-/g, '.')}
            </div>
            <h2
              className="text-2xl leading-none uppercase mb-1"
              style={{ color: theme.cardText, fontFamily: theme.fontHeading, fontWeight: 700 }}
            >
              {site.title}
            </h2>
            <div className="text-base mb-3" style={{ color: theme.accent, fontFamily: KO_DISPLAY }}>
              {site.titleKo}
            </div>
            <p className="text-[12px] leading-relaxed mb-4" style={{ color: theme.cardMuted, fontFamily: KO_SANS }}>
              {site.taglineKo}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {site.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[8.5px] tracking-[0.12em] uppercase px-2 py-0.5 rounded-full"
                  style={{
                    color: theme.cardText,
                    fontFamily: theme.fontBody,
                    background: 'rgba(255,113,206,0.1)',
                    border: '1px solid rgba(255,113,206,0.22)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* copy prompt button */}
            <button
              type="button"
              onClick={copyPrompt}
              className="w-full py-2.5 text-[10px] tracking-[0.22em] uppercase rounded-full transition-all duration-300 cursor-pointer"
              style={{
                fontFamily: theme.fontBody,
                color: copied ? '#1a0033' : theme.accent,
                background: copied ? theme.accent : 'transparent',
                border: `1px solid ${theme.accent}`,
              }}
            >
              {copied ? '✓ 복사됨' : '⧉ 프롬프트 복사'}
            </button>
          </div>

          <div
            className="absolute top-0 left-0 right-0 h-px transition-opacity duration-500"
            style={{ background: theme.accent, opacity: hover ? 0.85 : 0.3 }}
          />
        </motion.div>
      </Link>
    </motion.div>
  )
}

// ─────────────────────────────── Page ───────────────────────────────
export default function Landing() {
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const nx = useMotionValue(0)
  const ny = useMotionValue(0)
  const [pressed, setPressed] = useState(false)
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([])
  const burstId = useRef(0)
  const burstInterval = useRef<number | null>(null)

  useEffect(() => {
    document.body.style.background = theme.pageBg
    const link = document.querySelector("link[rel='icon']") as HTMLLinkElement | null
    if (link) link.href = `data:image/svg+xml,${encodeURIComponent(theme.faviconSvg)}`

    const onMove = (e: MouseEvent) => {
      px.set(e.clientX)
      py.set(e.clientY)
      nx.set((e.clientX / window.innerWidth - 0.5) * 2)
      ny.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    const spawnBurst = (bx: number, by: number) => {
      const id = burstId.current++
      setBursts((b) => [...b, { id, x: bx, y: by }])
      window.setTimeout(() => setBursts((b) => b.filter((it) => it.id !== id)), 1100)
    }
    const down = (e: MouseEvent) => {
      setPressed(true)
      spawnBurst(e.clientX, e.clientY)
      // keep bursting at the current cursor position while held down
      if (burstInterval.current === null) {
        burstInterval.current = window.setInterval(() => {
          spawnBurst(px.get(), py.get())
        }, 180)
      }
    }
    const stop = () => {
      setPressed(false)
      if (burstInterval.current !== null) {
        clearInterval(burstInterval.current)
        burstInterval.current = null
      }
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', stop)
    window.addEventListener('blur', stop)
    return () => {
      document.body.style.background = ''
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', stop)
      window.removeEventListener('blur', stop)
      if (burstInterval.current !== null) clearInterval(burstInterval.current)
    }
  }, [px, py, nx, ny])

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden" style={{ background: theme.pageBg }}>
      <VaporBackground nx={nx} ny={ny} />
      <CursorGlow x={px} y={py} pressed={pressed} />
      {bursts.map((b) => (
        <Burst key={b.id} x={b.x} y={b.y} />
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-12">
        {/* top bar */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="flex items-center justify-between mb-16"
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
          <span className="text-[11px]" style={{ color: theme.text, fontFamily: KO_SANS }}>
            3D 웹 실험실
          </span>
        </motion.div>

        {/* header (left aligned, classic gallery) */}
        <header className="mb-14 max-w-2xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="inline-block w-8 h-px" style={{ background: theme.accent }} />
            <span
              className="text-[10px] tracking-[0.5em] uppercase"
              style={{ color: theme.accent, fontFamily: theme.fontBody }}
            >
              The Collection · 컬렉션
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 1, ease }}
            className="leading-[0.92] mb-6"
          >
            <span
              className="block text-[clamp(2.4rem,7vw,4.5rem)] uppercase"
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
              className="block text-[clamp(2.2rem,6.5vw,4rem)] mt-1"
              style={{ color: theme.heading, fontFamily: KO_DISPLAY, textShadow: '0 0 28px rgba(255,113,206,0.45)' }}
            >
              몰입형 3D 실험실
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 1 }}
            className="text-sm leading-relaxed"
            style={{ color: theme.text, fontFamily: KO_SANS }}
          >
            인터랙티브 WebGL로 빚어낸 3D 웹 컬렉션입니다. 카드를{' '}
            <span style={{ color: theme.accent }}>호버</span>하면 제작에 사용한 프롬프트를 한·영으로 볼 수 있어요.
          </motion.p>
        </header>

        {/* classic grid gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sites.map((site, i) => (
            <SiteCard key={site.id} site={site} index={i} />
          ))}

          {/* coming soon */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * sites.length + 0.35, duration: 0.8, ease }}
            className="flex flex-col items-center justify-center text-center min-h-[22rem] p-6"
            style={{ border: `1px dashed ${theme.hairline}`, borderRadius: theme.radius }}
          >
            <span className="text-2xl mb-2" style={{ color: theme.accent, fontFamily: theme.fontHeading }}>
              +
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase mb-1" style={{ color: theme.muted, fontFamily: theme.fontBody }}>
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
