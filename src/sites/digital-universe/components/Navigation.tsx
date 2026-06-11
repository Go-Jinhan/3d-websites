import { motion } from 'framer-motion'

const links = ['UNIVERSE', 'PORTAL', 'NEXUS', 'CORE']

export function Navigation() {
  return (
    <motion.nav
      className="absolute top-0 left-0 right-0 flex items-center justify-between px-10 py-6 pointer-events-auto z-10"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <div className="absolute inset-0 w-2 h-2 rounded-full bg-cyan-400 animate-ping opacity-60" />
        </div>
        <span
          className="text-white font-bold tracking-[0.25em] text-sm font-mono"
        >
          NEXUS
        </span>
        <span className="text-[9px] font-mono text-cyan-400/60 tracking-widest border border-cyan-400/20 px-1.5 py-0.5 rounded">
          v2.0
        </span>
      </div>

      {/* Links */}
      <div className="hidden md:flex gap-8">
        {links.map((link, i) => (
          <motion.button
            key={link}
            className="text-gray-500 hover:text-white text-[11px] tracking-[0.3em] font-mono transition-colors duration-200 relative group"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 * i + 0.5 }}
          >
            {link}
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-400 group-hover:w-full transition-all duration-300" />
          </motion.button>
        ))}
      </div>

      {/* CTA */}
      <motion.button
        className="text-[11px] font-mono tracking-[0.2em] px-5 py-2 rounded transition-all duration-300"
        style={{
          background: 'rgba(0, 255, 255, 0.08)',
          border: '1px solid rgba(0, 255, 255, 0.3)',
          color: '#00ffff',
        }}
        whileHover={{
          background: 'rgba(0, 255, 255, 0.15)',
          boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        CONNECT
      </motion.button>
    </motion.nav>
  )
}
