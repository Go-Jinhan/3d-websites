import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

const COUNT = 14
const COLORS = ['#00ffff', '#aa00ff', '#ff00aa', '#00ff88']

interface Props {
  position?: [number, number, number]
}

// A field of floating abstract crystalline shards.
export function CrystalField({ position = [0, 0, -54] }: Props) {
  const groupRef = useRef<THREE.Group>(null!)
  const meshRefs = useRef<THREE.Group[]>([])

  const crystals = useMemo(() => {
    return Array.from({ length: COUNT }).map((_, i) => {
      const angle = (i / COUNT) * Math.PI * 2
      const r = 4 + (i % 3) * 2.5
      return {
        position: [
          Math.cos(angle) * r,
          (Math.sin(i * 1.7) * 3),
          Math.sin(angle) * r - (i % 4) * 3,
        ] as [number, number, number],
        scale: 0.5 + (i % 5) * 0.25,
        color: COLORS[i % COLORS.length],
        type: i % 3,
        speed: 0.2 + (i % 4) * 0.1,
      }
    })
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) groupRef.current.rotation.y = t * 0.04
    meshRefs.current.forEach((m, i) => {
      if (!m) return
      const c = crystals[i]
      m.rotation.x = t * c.speed
      m.rotation.y = t * c.speed * 0.7
      m.position.y = c.position[1] + Math.sin(t * 0.6 + i) * 0.5
    })
  })

  return (
    <group ref={groupRef} position={position}>
      {crystals.map((c, i) => (
        <group
          key={i}
          ref={(el) => {
            if (el) meshRefs.current[i] = el
          }}
          position={c.position}
          scale={c.scale}
        >
          <mesh>
            {c.type === 0 ? (
              <octahedronGeometry args={[1, 0]} />
            ) : c.type === 1 ? (
              <icosahedronGeometry args={[1, 0]} />
            ) : (
              <tetrahedronGeometry args={[1.2, 0]} />
            )}
            <MeshDistortMaterial
              color={c.color}
              emissive={c.color}
              emissiveIntensity={0.4}
              roughness={0.05}
              metalness={0.9}
              distort={0.2}
              speed={2}
            />
          </mesh>
          <mesh scale={1.02}>
            {c.type === 0 ? (
              <octahedronGeometry args={[1, 0]} />
            ) : c.type === 1 ? (
              <icosahedronGeometry args={[1, 0]} />
            ) : (
              <tetrahedronGeometry args={[1.2, 0]} />
            )}
            <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.3} />
          </mesh>
        </group>
      ))}

      <pointLight color="#00ffff" intensity={4} distance={20} />
      <pointLight color="#ff00aa" intensity={3} distance={18} position={[6, 4, 0]} />
      <pointLight color="#aa00ff" intensity={3} distance={18} position={[-6, -4, 0]} />
    </group>
  )
}
