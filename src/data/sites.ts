import { lazy, type LazyExoticComponent, type ComponentType } from 'react'

export interface SiteMeta {
  /** URL-safe id, also the route segment under /sites/ */
  id: string
  /** Display title shown on the gallery card */
  title: string
  /** Korean title / subtitle */
  titleKo: string
  /** One-line hook (EN) */
  tagline: string
  /** One-line hook (KO) */
  taglineKo: string
  /** Longer description for the card body */
  description: string
  /** The prompt this site was built from — original + Korean translation */
  prompt: { en: string; ko: string }
  /** Route path */
  path: string
  /** CSS gradient used for the card accent / preview */
  accent: string
  /** Tech / feature chips */
  tags: string[]
  /** ISO date the site was created */
  createdAt: string
  /** Lazily-loaded page component (code-split per site) */
  component: LazyExoticComponent<ComponentType>
}

/**
 * Registry of every 3D site in this project.
 *
 * To add a new site:
 *   1. Create  src/sites/<your-id>/<YourSite>.tsx  with a default export.
 *   2. Add a  PROMPT.md  in that folder documenting the prompt used.
 *   3. Append an entry here. The route + gallery card are generated automatically.
 */
export const sites: SiteMeta[] = [
  {
    id: 'digital-universe',
    title: 'DIGITAL UNIVERSE',
    titleKo: '디지털 유니버스',
    tagline: 'A cinematic sci-fi scroll journey through 8 worlds',
    taglineKo: '8개의 세계를 스크롤로 비행하는 시네마틱 사이파이 여정',
    description:
      'Scroll to fly a virtual camera through a deep-space sequence — neural core, data tunnel, crystal field, neon city, digital ocean, spiral galaxy, hyperspace jump, and the final portal.',
    prompt: {
      en: 'Create an immersive sci-fi inspired website with floating holographic interfaces, cinematic particle simulations, abstract 3D environments and experimental UI interactions that feel like a next-gen digital universe. Use WebGL/Three.js visuals with fluid motion and glowing particles, floating glassmorphism cards with layered depth, a dark cinematic aesthetic with neon gradients, and smooth camera-like transitions.',
      ko: '홀로그래픽 인터페이스, 시네마틱한 파티클 시뮬레이션, 추상적인 3D 환경, 실험적인 UI 인터랙션이 어우러진 차세대 디지털 유니버스 느낌의 몰입형 사이파이 웹사이트를 만든다. WebGL/Three.js로 유려한 모션과 빛나는 파티클을 구현하고, 깊이감 있는 글래스모피즘 카드, 네온 그라디언트의 다크 시네마틱 무드, 부드러운 카메라 전환을 더한다.',
    },
    path: '/sites/digital-universe',
    accent: 'linear-gradient(135deg, #00ffff 0%, #aa00ff 50%, #ff00aa 100%)',
    tags: ['Three.js', 'R3F', 'Shaders', 'Scroll', 'Postprocessing'],
    createdAt: '2026-06-11',
    component: lazy(() => import('../sites/digital-universe/DigitalUniverse')),
  },
]
