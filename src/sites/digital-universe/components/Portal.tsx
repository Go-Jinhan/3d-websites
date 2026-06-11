import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface Props {
  position?: [number, number, number]
}

// The final gateway — a luminous portal the camera flies toward.
export function Portal({ position = [0, 0, -118] }: Props) {
  const groupRef = useRef<THREE.Group>(null!)
  const coreRef = useRef<THREE.Mesh>(null!)
  const ringRefs = useRef<THREE.Mesh[]>([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    ringRefs.current.forEach((ring, i) => {
      if (!ring) return
      ring.rotation.z = t * (0.3 + i * 0.15) * (i % 2 ? 1 : -1)
    })
    if (coreRef.current) {
      const s = 1 + Math.sin(t * 1.5) * 0.08
      coreRef.current.scale.set(s, s, s)
    }
    if (groupRef.current) groupRef.current.rotation.z = t * 0.05
  })

  return (
    <group ref={groupRef} position={position}>
      {/* glowing core disc */}
      <mesh ref={coreRef}>
        <circleGeometry args={[3, 64]} />
        <MeshDistortMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={2}
          distort={0.3}
          speed={3}
          toneMapped={false}
        />
      </mesh>

      {/* concentric portal rings */}
      {[4, 5, 6.2, 7.5].map((radius, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) ringRefs.current[i] = el
          }}
        >
          <torusGeometry args={[radius, 0.08, 16, 100]} />
          <meshBasicMaterial
            color={['#00ffff', '#aa00ff', '#ff00aa', '#0066ff'][i]}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* energy particles around the rim */}
      {Array.from({ length: 40 }).map((_, i) => {
        const angle = (i / 40) * Math.PI * 2
        const r = 8
        return (
          <mesh key={`p-${i}`} position={[Math.cos(angle) * r, Math.sin(angle) * r, 0]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshBasicMaterial
              color={i % 2 ? '#00ffff' : '#ff00aa'}
              toneMapped={false}
            />
          </mesh>
        )
      })}

      <pointLight color="#00ffff" intensity={8} distance={30} />
      <pointLight color="#aa00ff" intensity={5} distance={25} position={[0, 0, 5]} />
    </group>
  )
}
