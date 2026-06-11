import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mulberry32 } from '../../../lib/prng'

const COUNT = 9000

const vertexShader = `
  uniform float uTime;
  uniform float uSize;
  attribute float aScale;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vStrength;

  void main() {
    vColor = aColor;

    vec4 modelPosition = modelMatrix * vec4(position, 1.0);

    float wave = sin(position.x * 0.4 + uTime * 0.6) *
                 cos(position.z * 0.3 + uTime * 0.4) * 0.4;
    modelPosition.y += wave;
    modelPosition.x += sin(position.z * 0.3 + uTime * 0.3) * 0.2;

    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;

    gl_Position = projectedPosition;
    gl_PointSize = uSize * aScale * (1.8 / -viewPosition.z);

    // brightness based on radial distance from the flight axis only
    float radial = length(position.xy);
    vStrength = clamp(1.0 - (radial / 18.0), 0.15, 1.0);
  }
`

const fragmentShader = `
  varying vec3 vColor;
  varying float vStrength;

  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    float strength = 1.0 - smoothstep(0.0, 0.5, d);
    strength = pow(strength, 2.5);

    if (strength < 0.005) discard;

    gl_FragColor = vec4(vColor, strength * vStrength);
  }
`

export function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null!)
  const matRef = useRef<THREE.ShaderMaterial>(null!)

  const geometry = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const aColors = new Float32Array(COUNT * 3)
    const scales = new Float32Array(COUNT)

    const palette = [
      new THREE.Color('#00ffff'),
      new THREE.Color('#aa00ff'),
      new THREE.Color('#0066ff'),
      new THREE.Color('#ff00aa'),
      new THREE.Color('#00ff88'),
      new THREE.Color('#ffffff'),
    ]

    const rand = mulberry32(1337)
    for (let i = 0; i < COUNT; i++) {
      // Distribute in a long cylindrical volume along the -Z flight path.
      const radius = 4 + rand() * 12
      const theta = rand() * Math.PI * 2

      positions[i * 3] = Math.cos(theta) * radius
      positions[i * 3 + 1] = Math.sin(theta) * radius * 0.8
      positions[i * 3 + 2] = 12 - rand() * 240

      const c = palette[Math.floor(rand() * palette.length)]
      aColors[i * 3] = c.r
      aColors[i * 3 + 1] = c.g
      aColors[i * 3 + 2] = c.b

      scales[i] = rand() * 2.5 + 0.3
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aColor', new THREE.BufferAttribute(aColors, 3))
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    return geo
  }, [])

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: 28 } }),
    [],
  )

  useFrame((state) => {
    if (matRef.current) matRef.current.uniforms.uTime.value = state.clock.elapsedTime
    if (pointsRef.current) pointsRef.current.rotation.z = state.clock.elapsedTime * 0.015
  })

  return (
    <points ref={pointsRef} geometry={geometry}>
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
  )
}
