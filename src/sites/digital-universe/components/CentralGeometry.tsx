import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

export function CentralGeometry() {
  const knotRef = useRef<THREE.Mesh>(null!)
  const wireRef = useRef<THREE.Mesh>(null!)
  const ring1Ref = useRef<THREE.Mesh>(null!)
  const ring2Ref = useRef<THREE.Mesh>(null!)
  const ring3Ref = useRef<THREE.Mesh>(null!)
  const sphereRef = useRef<THREE.Mesh>(null!)
  const groupRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    const t = state.clock.elapsedTime

    groupRef.current.rotation.y = t * 0.08
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.15

    knotRef.current.rotation.x = t * 0.12
    knotRef.current.rotation.z = t * 0.07

    wireRef.current.rotation.x = t * 0.12
    wireRef.current.rotation.z = t * 0.07

    ring1Ref.current.rotation.x = t * 0.4
    ring1Ref.current.rotation.z = t * 0.12

    ring2Ref.current.rotation.y = t * 0.25
    ring2Ref.current.rotation.z = -t * 0.18

    ring3Ref.current.rotation.x = -t * 0.2
    ring3Ref.current.rotation.y = t * 0.3

    sphereRef.current.rotation.y = -t * 0.15
    sphereRef.current.rotation.z = t * 0.08
  })

  return (
    <group ref={groupRef}>
      {/* Core solid torus knot */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[1.4, 0.38, 160, 32, 2, 3]} />
        <MeshDistortMaterial
          color="#1a0066"
          roughness={0}
          metalness={1}
          distort={0.25}
          speed={3}
          emissive="#6600cc"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh ref={wireRef}>
        <torusKnotGeometry args={[1.4, 0.38, 160, 32, 2, 3]} />
        <meshBasicMaterial color="#00ffff" wireframe transparent opacity={0.25} />
      </mesh>

      {/* Outer wireframe sphere */}
      <mesh ref={sphereRef}>
        <icosahedronGeometry args={[2.8, 2]} />
        <meshBasicMaterial color="#aa00ff" wireframe transparent opacity={0.08} />
      </mesh>

      {/* Orbital rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[2.6, 0.012, 16, 256]} />
        <meshBasicMaterial color="#ff00aa" />
      </mesh>

      <mesh ref={ring2Ref} rotation={[Math.PI / 4, Math.PI / 3, 0]}>
        <torusGeometry args={[3.1, 0.009, 16, 256]} />
        <meshBasicMaterial color="#00ffff" />
      </mesh>

      <mesh ref={ring3Ref} rotation={[0, Math.PI / 5, Math.PI / 3]}>
        <torusGeometry args={[3.5, 0.007, 16, 256]} />
        <meshBasicMaterial color="#aa00ff" />
      </mesh>

      {/* Point lights for glow */}
      <pointLight color="#00ffff" intensity={4} distance={8} />
      <pointLight color="#aa00ff" intensity={3} distance={6} position={[2, 1, 0]} />
      <pointLight color="#ff00aa" intensity={2} distance={5} position={[-2, -1, 1]} />
    </group>
  )
}
