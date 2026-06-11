import { motion } from 'framer-motion'
import { Navigation } from './Navigation'
import { HolographicCard } from './HolographicCard'

const cards = [
  { label: 'SYS.STATUS', title: 'NEURAL CORE', subtitle: 'ONLINE', value: '99.7%', color: '#00ffff', delay: 0.4 },
  { label: 'DATA.STREAM', title: 'QUANTUM FLUX', subtitle: 'ACTIVE', value: '∞ TB/s', color: '#aa00ff', delay: 0.55 },
  { label: 'NET.SYNC', title: 'GRID NODE', subtitle: 'LINKED', value: '128ms', color: '#ff00aa', delay: 0.7 },
]

const ease = [0.16, 1, 0.3, 1] as const

function SectionLabel({ text, color }: { text: string; color: string }) {
  return (
    <motion.div
      className="flex items-center gap-3 mb-6"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ amount: 0.5 }}
      transition={{ duration: 0.8 }}
    >
      <div className="h-px w-12" style={{ background: `${color}66` }} />
      <span className="text-[10px] tracking-[0.6em] font-mono uppercase" style={{ color }}>
        {text}
      </span>
    </motion.div>
  )
}

// ─────────────────────────────── Section 0: HERO ───────────────────────────────
function HeroSection() {
  return (
    <section className="h-screen flex flex-col items-center justify-center relative px-6">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease }}
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-12 bg-cyan-400/40" />
          <span className="text-[10px] tracking-[0.6em] text-cyan-400 font-mono uppercase">
            System Initialized
          </span>
          <div className="h-px w-12 bg-cyan-400/40" />
        </div>

        <h1 className="font-bold tracking-tight leading-none mb-2">
          <span className="block text-white text-[clamp(3rem,10vw,7rem)]">DIGITAL</span>
          <span
            className="block text-[clamp(3rem,10vw,7rem)]"
            style={{
              background: 'linear-gradient(135deg, #00ffff 0%, #aa00ff 50%, #ff00aa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            UNIVERSE
          </span>
        </h1>

        <p className="text-gray-500 text-[11px] tracking-[0.4em] font-mono uppercase mt-6">
          Enter the next dimension of web experience
        </p>

        <div className="flex items-center justify-center gap-4 mt-10">
          <motion.button
            className="px-8 py-3 text-[11px] font-mono tracking-[0.3em] text-black font-bold rounded"
            style={{ background: 'linear-gradient(135deg, #00ffff, #aa00ff)' }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0,255,255,0.4)' }}
            whileTap={{ scale: 0.97 }}
          >
            ENTER PORTAL
          </motion.button>
          <motion.button
            className="px-8 py-3 text-[11px] font-mono tracking-[0.3em] text-cyan-400 rounded"
            style={{ border: '1px solid rgba(0,255,255,0.3)', background: 'rgba(0,255,255,0.05)' }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,255,255,0.2)' }}
            whileTap={{ scale: 0.97 }}
          >
            LEARN MORE
          </motion.button>
        </div>
      </motion.div>

      {/* holographic HUD cards */}
      <div className="absolute bottom-24 left-0 right-0 hidden md:flex justify-center gap-4 px-8">
        {cards.map((card) => (
          <HolographicCard key={card.label} {...card} />
        ))}
      </div>

      {/* scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-[9px] font-mono text-gray-600 tracking-[0.4em]">SCROLL</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-cyan-400 to-transparent"
          animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ transformOrigin: 'top' }}
        />
      </motion.div>
    </section>
  )
}

// ─────────────────────── Generic cinematic text section ───────────────────────
function StorySection({
  label,
  titleA,
  titleB,
  body,
  color,
  align,
  stat,
}: {
  label: string
  titleA: string
  titleB: string
  body: string
  color: string
  align: 'left' | 'right' | 'center'
  stat: { k: string; v: string }[]
}) {
  const alignClass =
    align === 'left'
      ? 'items-start text-left pl-[8vw]'
      : align === 'right'
        ? 'items-end text-right pr-[8vw]'
        : 'items-center text-center'

  return (
    <section className={`h-screen flex flex-col justify-center relative px-6 ${alignClass}`}>
      <motion.div
        className="max-w-xl"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.5 }}
        transition={{ duration: 1, ease }}
      >
        <SectionLabel text={label} color={color} />

        <h2 className="font-bold leading-none tracking-tight mb-4">
          <span className="block text-white text-[clamp(2.5rem,7vw,5rem)]">{titleA}</span>
          <span
            className="block text-[clamp(2.5rem,7vw,5rem)]"
            style={{
              background: `linear-gradient(135deg, ${color}, #ffffff)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {titleB}
          </span>
        </h2>

        <p className="text-gray-400 text-sm leading-relaxed max-w-md mb-8">{body}</p>

        <div className={`flex gap-8 ${align === 'right' ? 'justify-end' : ''}`}>
          {stat.map((s) => (
            <div key={s.k}>
              <div className="text-2xl font-bold font-mono" style={{ color }}>
                {s.v}
              </div>
              <div className="text-[9px] tracking-[0.3em] font-mono text-gray-600 uppercase mt-1">
                {s.k}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

// ─────────────────────────────── Section 4: PORTAL ───────────────────────────────
function PortalSection() {
  return (
    <section className="h-screen flex flex-col items-center justify-center relative px-6">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ amount: 0.5 }}
        transition={{ duration: 1.2, ease }}
      >
        <SectionLabel text="Gateway Online" color="#00ffff" />
        <h2 className="font-bold leading-none tracking-tight mb-6">
          <span
            className="block text-[clamp(3rem,9vw,6.5rem)]"
            style={{
              background: 'linear-gradient(135deg, #00ffff 0%, #aa00ff 50%, #ff00aa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            CROSS OVER
          </span>
        </h2>
        <p className="text-gray-400 text-sm tracking-[0.2em] font-mono uppercase mb-10">
          The portal is open · Step into infinity
        </p>
        <motion.button
          className="px-12 py-4 text-xs font-mono tracking-[0.4em] text-black font-bold rounded-full"
          style={{ background: 'linear-gradient(135deg, #00ffff, #aa00ff, #ff00aa)' }}
          whileHover={{ scale: 1.08, boxShadow: '0 0 60px rgba(0,255,255,0.5)' }}
          whileTap={{ scale: 0.96 }}
        >
          INITIALIZE
        </motion.button>
      </motion.div>
    </section>
  )
}

export function Overlay() {
  return (
    <div className="relative z-10 w-full">
      {/* fixed navigation stays on top through the whole journey */}
      <div className="fixed top-0 left-0 right-0 z-20 pointer-events-none">
        <Navigation />
      </div>

      <HeroSection />

      <StorySection
        label="Data Stream"
        titleA="ENTER THE"
        titleB="QUANTUM FLOW"
        body="Dive through an endless tunnel of pure information. Every ring a gateway, every pulse a heartbeat of the network coursing at the speed of light."
        color="#00ffff"
        align="left"
        stat={[
          { k: 'Throughput', v: '∞ TB/s' },
          { k: 'Latency', v: '0.2ms' },
        ]}
      />

      <StorySection
        label="Abstract Forms"
        titleA="CRYSTALLINE"
        titleB="DIMENSIONS"
        body="Suspended in the void, geometric intelligences drift and refract. Each crystal a fragment of computation, alive with distortion and neon fire."
        color="#aa00ff"
        align="right"
        stat={[
          { k: 'Nodes', v: '14K' },
          { k: 'Sync', v: '100%' },
        ]}
      />

      <StorySection
        label="The Grid"
        titleA="NEON"
        titleB="METROPOLIS"
        body="A living digital city stretches below — towers of light breathing in the dark. This is where data builds skylines and signals never sleep."
        color="#ff00aa"
        align="left"
        stat={[
          { k: 'Towers', v: '81' },
          { k: 'Uptime', v: '24/7' },
        ]}
      />

      <StorySection
        label="Liquid Data"
        titleA="DIGITAL"
        titleB="OCEAN"
        body="Glide between two infinite waveforms — a sea of pure signal rippling above and below. Every pulse a wave, every wave a thought rolling through the deep."
        color="#00ffff"
        align="center"
        stat={[
          { k: 'Frequency', v: '60 Hz' },
          { k: 'Depth', v: '∞' },
        ]}
      />

      <StorySection
        label="Deep Space"
        titleA="SPIRAL"
        titleB="GALAXY"
        body="Fourteen thousand stars spin around a blazing core. An entire universe of computation, drifting in silence at the edge of the known network."
        color="#aa00ff"
        align="right"
        stat={[
          { k: 'Stars', v: '14K' },
          { k: 'Arms', v: '4' },
        ]}
      />

      <StorySection
        label="Velocity"
        titleA="HYPERSPACE"
        titleB="JUMP"
        body="Hold on. The streams collapse into streaks of light as the universe folds around you. This is faster-than-thought travel toward the final gateway."
        color="#0088ff"
        align="center"
        stat={[
          { k: 'Speed', v: 'c × 10⁴' },
          { k: 'ETA', v: '00:03' },
        ]}
      />

      <PortalSection />
    </div>
  )
}
