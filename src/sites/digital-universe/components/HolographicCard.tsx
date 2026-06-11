import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface Props {
  label: string
  title: string
  subtitle: string
  value: string
  color: string
  delay?: number
}

export function HolographicCard({ label, title, subtitle, value, color, delay = 0 }: Props) {
  const [scanY, setScanY] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setScanY((v) => (v + 1) % 100)
    }, 30)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      className="relative w-44 rounded-xl overflow-hidden cursor-pointer pointer-events-auto"
      style={{
        background: 'rgba(0, 0, 20, 0.6)',
        backdropFilter: 'blur(16px)',
        border: `1px solid ${color}30`,
        boxShadow: `0 0 30px ${color}18, inset 0 0 30px ${color}06`,
      }}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: 'easeOut' }}
      whileHover={{
        scale: 1.06,
        y: -6,
        boxShadow: `0 0 50px ${color}35, inset 0 0 40px ${color}12`,
        borderColor: `${color}60`,
      }}
    >
      {/* Top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />

      {/* Scan line */}
      <div
        className="absolute left-0 right-0 h-px opacity-20 pointer-events-none"
        style={{
          top: `${scanY}%`,
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        }}
      />

      <div className="p-4">
        <div className="text-[9px] tracking-[0.4em] font-mono mb-3 uppercase" style={{ color }}>
          {label}
        </div>

        <div className="text-white text-xs font-bold tracking-[0.15em] font-mono">{title}</div>

        <div className="text-gray-600 text-[9px] tracking-widest mt-0.5 font-mono uppercase">
          {subtitle}
        </div>

        <div className="text-2xl font-bold mt-4 font-mono" style={{ color }}>
          {value}
        </div>

        {/* Bottom bar */}
        <div className="mt-3 h-px w-full" style={{ background: `${color}20` }} />
        <div className="mt-1 h-px w-1/2" style={{ background: `${color}40` }} />
      </div>

      {/* Corner accents */}
      <div
        className="absolute top-2 right-2 w-2 h-2"
        style={{
          borderTop: `1px solid ${color}60`,
          borderRight: `1px solid ${color}60`,
        }}
      />
      <div
        className="absolute bottom-2 left-2 w-2 h-2"
        style={{
          borderBottom: `1px solid ${color}60`,
          borderLeft: `1px solid ${color}60`,
        }}
      />
    </motion.div>
  )
}
