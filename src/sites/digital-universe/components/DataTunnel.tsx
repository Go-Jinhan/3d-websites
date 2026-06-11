import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const RINGS = 18
const SPACING = 2.2
const COLORS = ['#00ffff', '#aa00ff', '#ff00aa', '#0066ff']

interface Props {
  position?: [number, number, number]
}

// A flythrough tunnel of glowing rings — camera passes straight through.
export function DataTunnel({ position = [0, 0, -28] }: Props) {
  const groupRef = useRef<THREE.Group>(null!)
  const ringRefs = useRef<THREE.Mesh[]>([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    ringRefs.current.forEach((ring, i) => {
      if (!ring) return
      ring.rotation.z = t * (0.2 + (i % 4) * 0.08) * (i % 2 ? 1 : -1)
      const s = 1 + Math.sin(t * 0.8 + i * 0.5) * 0.06
      ring.scale.set(s, s, 1)
    })
    if (groupRef.current) groupRef.current.rotation.z = t * 0.03
  })

  return (
    <group ref={groupRef} position={position}>
      {Array.from({ length: RINGS }).map((_, i) => {
        const color = COLORS[i % COLORS.length]
        const z = (RINGS / 2 - i) * SPACING
        const radius = 3 + Math.sin(i * 0.6) * 0.6
        return (
          <mesh
            key={i}
            ref={(el) => {
              if (el) ringRefs.current[i] = el
            }}
            position={[0, 0, z]}
          >
            <torusGeometry args={[radius, 0.035, 16, 80]} />
            <meshBasicMaterial color={color} transparent opacity={0.85} />
          </mesh>
        )
      })}

      {/* inner faint rings for depth */}
      {Array.from({ length: RINGS }).map((_, i) => {
        const z = (RINGS / 2 - i) * SPACING
        return (
          <mesh key={`inner-${i}`} position={[0, 0, z]}>
            <torusGeometry args={[1.6, 0.015, 12, 60]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
          </mesh>
        )
      })}

      <pointLight color="#00ffff" intensity={3} distance={12} position={[0, 0, 4]} />
      <pointLight color="#aa00ff" intensity={3} distance={12} position={[0, 0, -8]} />
    </group>
  )
}
