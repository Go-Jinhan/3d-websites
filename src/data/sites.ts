import { lazy, type LazyExoticComponent, type ComponentType } from 'react'

export interface SiteMeta {
  /** URL-safe id, also the route segment under /sites/ */
  id: string
  /** Display title shown on the gallery card */
  title: string
  /** One-line hook */
  tagline: string
  /** Longer description for the card body */
  description: string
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
    tagline: 'A cinematic sci-fi scroll journey through 8 worlds',
    description:
      'Scroll to fly a virtual camera through a deep-space sequence — neural core, data tunnel, crystal field, neon city, digital ocean, spiral galaxy, hyperspace jump, and the final portal.',
    path: '/sites/digital-universe',
    accent: 'linear-gradient(135deg, #00ffff 0%, #aa00ff 50%, #ff00aa 100%)',
    tags: ['Three.js', 'R3F', 'Shaders', 'Scroll', 'Postprocessing'],
    createdAt: '2026-06-11',
    component: lazy(() => import('../sites/digital-universe/DigitalUniverse')),
  },
]
