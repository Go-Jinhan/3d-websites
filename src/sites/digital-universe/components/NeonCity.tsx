import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const GRID = 9
const GAP = 2.4
const COLORS = ['#00ffff', '#aa00ff', '#ff00aa', '#0066ff']

interface Props {
  position?: [number, number, number]
}

// An abstract neon metropolis — a grid of glowing towers seen from above.
export function NeonCity({ position = [0, -4, -84] }: Props) {
  const groupRef = useRef<THREE.Group>(null!)
  const towerRefs = useRef<THREE.Group[]>([])

  const towers = useMemo(() => {
    const arr: {
      position: [number, number, number]
      height: number
      color: string
      speed: number
    }[] = []
    let idx = 0
    for (let x = 0; x < GRID; x++) {
      for (let z = 0; z < GRID; z++) {
        const seed = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453
        const rnd = seed - Math.floor(seed)
        const height = 1.5 + rnd * 7
        arr.push({
          position: [(x - GRID / 2) * GAP, height / 2, (z - GRID / 2) * GAP],
          height,
          color: COLORS[idx % COLORS.length],
          speed: 0.5 + rnd * 1.5,
        })
        idx++
      }
    }
    return arr
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) groupRef.current.rotation.y = Math.sin(t * 0.08) * 0.15
    towerRefs.current.forEach((g, i) => {
      if (!g) return
      const mat = (g.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial
      mat.opacity = 0.15 + (Math.sin(t * towers[i].speed + i) * 0.5 + 0.5) * 0.25
    })
  })

  return (
    <group ref={groupRef} position={position}>
      {towers.map((tower, i) => (
        <group
          key={i}
          ref={(el) => {
            if (el) towerRefs.current[i] = el
          }}
          position={tower.position}
        >
          {/* solid dark body */}
          <mesh>
            <boxGeometry args={[1, tower.height, 1]} />
            <meshBasicMaterial color="#0a0a18" transparent opacity={0.3} />
          </mesh>
          {/* neon wireframe edges */}
          <mesh>
            <boxGeometry args={[1, tower.height, 1]} />
            <meshBasicMaterial color={tower.color} wireframe />
          </mesh>
          {/* glowing top */}
          <mesh position={[0, tower.height / 2 + 0.05, 0]}>
            <boxGeometry args={[1.05, 0.1, 1.05]} />
            <meshBasicMaterial color={tower.color} />
          </mesh>
        </group>
      ))}

      {/* ground glow plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[GRID * GAP + 6, GRID * GAP + 6]} />
        <meshBasicMaterial color="#0a0020" transparent opacity={0.5} />
      </mesh>

      <pointLight color="#00ffff" intensity={5} distance={30} position={[0, 12, 0]} />
      <pointLight color="#ff00aa" intensity={3} distance={25} position={[10, 6, 10]} />
    </group>
  )
}
