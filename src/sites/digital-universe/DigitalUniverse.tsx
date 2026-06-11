import { Canvas } from '@react-three/fiber'
import { Suspense, useRef, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Scene } from './components/Scene'
import { Overlay } from './components/Overlay'

export default function DigitalUniverse() {
  // Scroll progress (0→1) and mouse, kept in refs to avoid re-rendering on every frame.
  const scrollRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // start at the top whenever this site mounts
    window.scrollTo(0, 0)
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? window.scrollY / max : 0
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    mouseRef.current = {
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: -(e.clientY / window.innerHeight - 0.5) * 2,
    }
  }, [])

  return (
    <div className="relative w-full" onMouseMove={handleMouseMove}>
      {/* Fixed full-screen 3D background — the cinematic camera flies through it */}
      <div className="fixed inset-0 w-full h-screen" style={{ background: '#00000a' }}>
        <Canvas
          camera={{ position: [0, 0.5, 7], fov: 62 }}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <Scene scrollRef={scrollRef} mouseRef={mouseRef} />
          </Suspense>
        </Canvas>
      </div>

      {/* Back to gallery */}
      <Link
        to="/"
        className="fixed bottom-6 left-6 z-30 px-4 py-2 text-[10px] font-mono tracking-[0.3em] text-cyan-400 rounded transition-all duration-300 hover:bg-cyan-400/10"
        style={{ border: '1px solid rgba(0,255,255,0.3)', background: 'rgba(0,10,20,0.5)', backdropFilter: 'blur(8px)' }}
      >
        ← GALLERY
      </Link>

      {/* Scrollable HTML overlay drives the journey */}
      <Overlay />
    </div>
  )
}
