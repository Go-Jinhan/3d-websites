import { useRef, type MutableRefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface Waypoint {
  pos: THREE.Vector3
  look: THREE.Vector3
}

// Cinematic flight path through the deep space scene.
// offset 0 -> 1 maps across these keyframes.
const waypoints: Waypoint[] = [
  { pos: new THREE.Vector3(0, 0.5, 7), look: new THREE.Vector3(0, 0, 0) }, // hero
  { pos: new THREE.Vector3(0, 0, -12), look: new THREE.Vector3(0, 0, -28) }, // data tunnel
  { pos: new THREE.Vector3(-3.5, 2, -42), look: new THREE.Vector3(0, 0, -54) }, // crystal field
  { pos: new THREE.Vector3(4, 6, -70), look: new THREE.Vector3(0, 0, -84) }, // neon city
  { pos: new THREE.Vector3(0, 0, -102), look: new THREE.Vector3(0, 0, -117) }, // energy terrain
  { pos: new THREE.Vector3(6, 3, -140), look: new THREE.Vector3(0, 0, -156) }, // galaxy spiral
  { pos: new THREE.Vector3(0, 0, -180), look: new THREE.Vector3(0, 0, -202) }, // hyperspace jump
  { pos: new THREE.Vector3(0, 0, -218), look: new THREE.Vector3(0, 0, -238) }, // portal
]

interface Props {
  scrollRef: MutableRefObject<number>
  mouseRef: MutableRefObject<{ x: number; y: number }>
}

function smoothstep(t: number) {
  return t * t * (3 - 2 * t)
}

export function CameraRig({ scrollRef, mouseRef }: Props) {
  const { camera } = useThree()
  const currentLook = useRef(new THREE.Vector3(0, 0, 0))
  const targetPos = useRef(new THREE.Vector3())
  const targetLook = useRef(new THREE.Vector3())

  useFrame((state) => {
    const offset = THREE.MathUtils.clamp(scrollRef.current, 0, 1)
    const scaled = offset * (waypoints.length - 1)
    const i = Math.min(Math.floor(scaled), waypoints.length - 2)
    const f = smoothstep(scaled - i)

    const a = waypoints[i]
    const b = waypoints[i + 1]

    targetPos.current.lerpVectors(a.pos, b.pos, f)
    targetLook.current.lerpVectors(a.look, b.look, f)

    // subtle cinematic drift + mouse parallax
    const t = state.clock.elapsedTime
    targetPos.current.x += Math.sin(t * 0.3) * 0.25 + mouseRef.current.x * 0.6
    targetPos.current.y += Math.cos(t * 0.25) * 0.18 + mouseRef.current.y * 0.4

    camera.position.lerp(targetPos.current, 0.055)
    currentLook.current.lerp(targetLook.current, 0.055)
    camera.lookAt(currentLook.current)
  })

  return null
}
