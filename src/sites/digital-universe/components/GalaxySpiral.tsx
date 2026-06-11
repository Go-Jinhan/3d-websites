import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mulberry32 } from '../../../lib/prng'

const COUNT = 14000
const ARMS = 4
const RADIUS = 22

const vertexShader = `
  uniform float uTime;
  uniform float uSize;
  attribute float aScale;
  attribute vec3 aColor;
  attribute float aRadius;
  varying vec3 vColor;

  void main() {
    vColor = aColor;
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;
    gl_Position = projectedPosition;
    gl_PointSize = uSize * aScale * (1.0 / -viewPosition.z);
  }
`

const fragmentShader = `
  varying vec3 vColor;
  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    float strength = 1.0 - smoothstep(0.0, 0.5, d);
    strength = pow(strength, 2.0);
    if (strength < 0.01) discard;
    gl_FragColor = vec4(vColor, strength);
  }
`

interface Props {
  position?: [number, number, number]
}

// A slowly rotating spiral galaxy of colored stars.
export function GalaxySpiral({ position = [0, 0, -155] }: Props) {
  const groupRef = useRef<THREE.Group>(null!)
  const matRef = useRef<THREE.ShaderMaterial>(null!)

  const geometry = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const colors = new Float32Array(COUNT * 3)
    const scales = new Float32Array(COUNT)
    const radii = new Float32Array(COUNT)

    const inner = new THREE.Color('#ffccff')
    const mid = new THREE.Color('#aa00ff')
    const outer = new THREE.Color('#0066ff')

    const rand = mulberry32(7777)
    for (let i = 0; i < COUNT; i++) {
      const radius = Math.pow(rand(), 0.7) * RADIUS
      const arm = (i % ARMS) / ARMS
      const spin = radius * 0.28
      const branch = arm * Math.PI * 2 + spin

      const spread = (rand() - 0.5) * (0.6 + radius * 0.08)
      const spreadY = (rand() - 0.5) * (0.4 + radius * 0.02)

      positions[i * 3] = Math.cos(branch) * radius + spread
      positions[i * 3 + 1] = spreadY
      positions[i * 3 + 2] = Math.sin(branch) * radius + spread

      const c = inner.clone()
      c.lerp(mid, Math.min(radius / (RADIUS * 0.5), 1))
      if (radius > RADIUS * 0.5) c.lerp(outer, (radius - RADIUS * 0.5) / (RADIUS * 0.5))
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b

      scales[i] = rand() * 2 + 0.5
      radii[i] = radius
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    geo.setAttribute('aRadius', new THREE.BufferAttribute(radii, 1))
    return geo
  }, [])

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: 90 } }),
    [],
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (matRef.current) matRef.current.uniforms.uTime.value = t
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.06
      groupRef.current.rotation.x = Math.PI * 0.12
    }
  })

  return (
    <group ref={groupRef} position={position}>
      <points geometry={geometry}>
        <shaderMaterial
          ref={matRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* bright galactic core */}
      <mesh>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <pointLight color="#ffccff" intensity={6} distance={40} />
    </group>
  )
}
