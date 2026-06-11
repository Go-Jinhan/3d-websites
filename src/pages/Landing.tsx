import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { sites } from '../data/sites'

const ease = [0.16, 1, 0.3, 1] as const
const YEAR = new Date().getFullYear()

function SiteCard({ site, index }: { site: (typeof sites)[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 * index + 0.3, duration: 0.8, ease }}
    >
      <Link to={site.path} className="group block">
        <div
          className="relative rounded-2xl overflow-hidden h-full transition-all duration-300"
          style={{
            background: 'rgba(8, 8, 20, 0.6)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* preview banner */}
          <div className="relative h-40 overflow-hidden" style={{ background: site.accent }}>
            <div className="absolute inset-0 opacity-30 mix-blend-overlay"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.6), transparent 40%), radial-gradient(circle at 70% 70%, rgba(0,0,0,0.4), transparent 50%)',
              }}
            />
            {/* scanlines */}
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 3px)',
              }}
            />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
              <span className="text-[9px] font-mono tracking-[0.3em] text-white/70 uppercase">
                {site.id}
              </span>
              <span className="text-[9px] font-mono text-white/50">{site.createdAt}</span>
            </div>
            {/* enter overlay on hover */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-xs font-mono tracking-[0.4em] text-white border border-white/40 px-5 py-2 rounded-full">
                ENTER →
              </span>
            </div>
          </div>

          {/* body */}
          <div className="p-5">
            <h2 className="text-white text-lg font-bold tracking-tight mb-1 font-mono">
              {site.title}
            </h2>
            <p className="text-cyan-400/80 text-[11px] tracking-wide mb-3">{site.tagline}</p>
            <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-3">
              {site.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {site.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[9px] font-mono tracking-wider text-gray-400 px-2 py-1 rounded"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* accent glow line */}
          <div className="absolute top-0 left-0 right-0 h-px opacity-60" style={{ background: site.accent }} />
        </div>
      </Link>
    </motion.div>
  )
}

export default function Landing() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden" style={{ background: '#05050c' }}>
      {/* background grid + glow */}
      <div className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />
      <div className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(170,0,255,0.15), transparent 50%), radial-gradient(circle at 80% 80%, rgba(0,255,255,0.1), transparent 40%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        {/* header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-cyan-400" />
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-cyan-400 animate-ping opacity-60" />
            </div>
            <span className="text-[10px] font-mono tracking-[0.5em] text-cyan-400 uppercase">
              3D Web Lab
            </span>
          </div>

          <h1 className="font-bold tracking-tight leading-none mb-4">
            <span className="block text-white text-[clamp(2.5rem,8vw,5rem)]">EXPERIMENTS IN</span>
            <span
              className="block text-[clamp(2.5rem,8vw,5rem)]"
              style={{
                background: 'linear-gradient(135deg, #00ffff 0%, #aa00ff 50%, #ff00aa 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              IMMERSIVE 3D
            </span>
          </h1>

          <p className="text-gray-400 text-sm max-w-xl leading-relaxed">
            A growing collection of interactive WebGL experiences — each one an experiment in
            cinematic motion, shaders, and surreal digital atmospheres. Pick a world below to dive in.
          </p>

          <div className="flex items-center gap-6 mt-6 text-[10px] font-mono tracking-widest text-gray-600 uppercase">
            <span>
              <span className="text-cyan-400">{sites.length}</span> {sites.length === 1 ? 'Experience' : 'Experiences'}
            </span>
            <span className="text-gray-700">·</span>
            <span>Built with Three.js + R3F</span>
          </div>
        </motion.header>

        {/* gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sites.map((site, i) => (
            <SiteCard key={site.id} site={site} index={i} />
          ))}

          {/* coming soon placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 * sites.length + 0.3, duration: 0.8, ease }}
            className="rounded-2xl border border-dashed border-white/10 flex flex-col items-center justify-center min-h-[20rem] text-center p-6"
          >
            <div className="text-3xl text-gray-700 mb-3">+</div>
            <p className="text-gray-600 text-xs font-mono tracking-widest uppercase">More worlds</p>
            <p className="text-gray-700 text-[10px] mt-1">coming soon</p>
          </motion.div>
        </div>

        {/* footer */}
        <footer className="mt-20 pt-8 border-t border-white/5 flex items-center justify-between text-[10px] font-mono tracking-widest text-gray-700 uppercase">
          <span>3D Web Lab · {YEAR}</span>
          <span>◈ All systems nominal</span>
        </footer>
      </div>
    </div>
  )
}
