import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
  uniform float uTime;
  varying float vElev;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 p = position;
    float e =
      sin(p.x * 0.25 + uTime * 0.8) * 1.6 +
      cos(p.y * 0.22 + uTime * 0.6) * 1.6 +
      sin((p.x + p.y) * 0.15 + uTime) * 0.8;
    p.z += e;
    vElev = e;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const fragmentShader = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vElev;
  varying vec2 vUv;

  void main() {
    float g = clamp(0.45 + vElev * 0.22, 0.0, 1.0);
    vec3 col = mix(uColorA, uColorB, g);
    // fade edges so the grid dissolves into the void
    float edge = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x) *
                 smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
    gl_FragColor = vec4(col, edge);
  }
`

interface Props {
  position?: [number, number, number]
}

// A digital ocean — two mirrored wireframe planes rippling with sine waves.
export function EnergyTerrain({ position = [0, 0, -115] }: Props) {
  const topRef = useRef<THREE.ShaderMaterial>(null!)
  const botRef = useRef<THREE.ShaderMaterial>(null!)

  const uniformsTop = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#001a33') },
      uColorB: { value: new THREE.Color('#00ffff') },
    }),
    [],
  )
  const uniformsBot = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#1a0033') },
      uColorB: { value: new THREE.Color('#aa00ff') },
    }),
    [],
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (topRef.current) topRef.current.uniforms.uTime.value = t
    if (botRef.current) botRef.current.uniforms.uTime.value = t * 1.1
  })

  return (
    <group position={position}>
      {/* ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 9, 0]}>
        <planeGeometry args={[80, 80, 120, 120]} />
        <shaderMaterial
          ref={topRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniformsTop}
          wireframe
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -9, 0]}>
        <planeGeometry args={[80, 80, 120, 120]} />
        <shaderMaterial
          ref={botRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniformsBot}
          wireframe
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>

      <pointLight color="#00ffff" intensity={3} distance={30} position={[0, 0, 6]} />
    </group>
  )
}
