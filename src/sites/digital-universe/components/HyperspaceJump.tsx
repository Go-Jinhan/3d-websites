import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mulberry32 } from '../../../lib/prng'

const COUNT = 260
const LENGTH = 60
const COLORS = ['#00ffff', '#aa00ff', '#ff00aa', '#ffffff', '#0066ff']

interface Props {
  position?: [number, number, number]
}

// Light-speed streaks rushing past the camera — a hyperspace jump.
export function HyperspaceJump({ position = [0, 0, -195] }: Props) {
  const refs = useRef<THREE.Mesh[]>([])

  const streaks = useMemo(() => {
    const rand = mulberry32(2024)
    return Array.from({ length: COUNT }).map(() => {
      const angle = rand() * Math.PI * 2
      const r = 1.5 + rand() * 14
      return {
        x: Math.cos(angle) * r,
        y: Math.sin(angle) * r,
        z: (rand() - 0.5) * LENGTH,
        len: 2 + rand() * 6,
        speed: 18 + rand() * 30,
        color: COLORS[Math.floor(rand() * COLORS.length)],
      }
    })
  }, [])

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05)
    refs.current.forEach((m, i) => {
      if (!m) return
      const s = streaks[i]
      m.position.z += s.speed * d
      // loop back to the far end once it passes the front
      if (m.position.z > LENGTH / 2) m.position.z = -LENGTH / 2
      // subtle pulse
      const pulse = 0.8 + Math.sin(state.clock.elapsedTime * 4 + i) * 0.2
      m.scale.z = pulse
    })
  })

  return (
    <group position={position}>
      {streaks.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) refs.current[i] = el
          }}
          position={[s.x, s.y, s.z]}
          scale={[1, 1, 1]}
        >
          <boxGeometry args={[0.03, 0.03, s.len]} />
          <meshBasicMaterial color={s.color} toneMapped={false} />
        </mesh>
      ))}

      <pointLight color="#ffffff" intensity={2} distance={20} />
      <pointLight color="#00ffff" intensity={3} distance={25} position={[0, 0, 10]} />
    </group>
  )
}
