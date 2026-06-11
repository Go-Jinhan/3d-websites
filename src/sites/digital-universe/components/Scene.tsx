import { type MutableRefObject } from 'react'
import { ParticleField } from './ParticleField'
import { CentralGeometry } from './CentralGeometry'
import { DataTunnel } from './DataTunnel'
import { CrystalField } from './CrystalField'
import { NeonCity } from './NeonCity'
import { EnergyTerrain } from './EnergyTerrain'
import { GalaxySpiral } from './GalaxySpiral'
import { HyperspaceJump } from './HyperspaceJump'
import { Portal } from './Portal'
import { Effects } from './Effects'
import { CameraRig } from './CameraRig'

interface Props {
  scrollRef: MutableRefObject<number>
  mouseRef: MutableRefObject<{ x: number; y: number }>
}

export function Scene({ scrollRef, mouseRef }: Props) {
  return (
    <>
      <color attach="background" args={['#00000a']} />
      <fog attach="fog" args={['#00000a', 25, 85]} />

      <ambientLight intensity={0.12} />
      <directionalLight position={[5, 5, 5]} intensity={0.4} color="#ffffff" />

      <CameraRig scrollRef={scrollRef} mouseRef={mouseRef} />

      {/* Particles span the whole depth of the journey */}
      <ParticleField />

      {/* Sequential environments laid out along -Z */}
      <CentralGeometry />
      <DataTunnel position={[0, 0, -28]} />
      <CrystalField position={[0, 0, -54]} />
      <NeonCity position={[0, -4, -84]} />
      <EnergyTerrain position={[0, 0, -115]} />
      <GalaxySpiral position={[0, 0, -155]} />
      <HyperspaceJump position={[0, 0, -195]} />
      <Portal position={[0, 0, -235]} />

      <Effects />
    </>
  )
}
