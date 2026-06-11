// Premium landing themes. Toggle between them on the gallery page to compare.

export interface LandingTheme {
  id: string
  label: string
  /** page background color */
  pageBg: string
  /** decorative radial glow layered over the background */
  pageGradient: string
  /** subtle texture overlay (e.g. fine lines) */
  texture: string
  heading: string
  text: string
  muted: string
  /** primary accent (gold / charcoal / silver) */
  accent: string
  cardBg: string
  cardBorder: string
  cardHoverBorder: string
  cardText: string
  cardMuted: string
  /** hairline / divider color */
  hairline: string
  fontHeading: string
  fontBody: string
  /** small dot color shown in the theme toggle */
  dot: string
  faviconSvg: string
}

const SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif"
const SANS = "'Inter', system-ui, -apple-system, sans-serif"

// A wireframe diamond — reads as both "3D" and "jewel". Used for the favicon.
const diamond = (bg: string, line: string, radius = 7) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
  `<rect width="32" height="32" rx="${radius}" fill="${bg}"/>` +
  `<path d="M16 4.5 L27 16 L16 27.5 L5 16 Z" fill="none" stroke="${line}" stroke-width="1.1"/>` +
  `<path d="M5 16 L16 11.5 L27 16 L16 20.5 Z" fill="none" stroke="${line}" stroke-width="0.8" opacity="0.6"/>` +
  `<line x1="16" y1="4.5" x2="16" y2="27.5" stroke="${line}" stroke-width="0.5" opacity="0.45"/>` +
  `</svg>`

export const landingThemes: LandingTheme[] = [
  {
    id: 'luxury',
    label: 'Luxury',
    pageBg: '#0a0908',
    pageGradient:
      'radial-gradient(circle at 50% -10%, rgba(212,175,122,0.10), transparent 45%), radial-gradient(circle at 85% 90%, rgba(212,175,122,0.05), transparent 40%)',
    texture: 'none',
    heading: '#f5f0e6',
    text: '#a8a096',
    muted: '#6b665d',
    accent: '#d4af7a',
    cardBg: 'rgba(22, 20, 16, 0.55)',
    cardBorder: 'rgba(212, 175, 122, 0.16)',
    cardHoverBorder: 'rgba(212, 175, 122, 0.5)',
    cardText: '#f5f0e6',
    cardMuted: '#8a8478',
    hairline: 'rgba(212, 175, 122, 0.22)',
    fontHeading: SERIF,
    fontBody: SANS,
    dot: '#d4af7a',
    faviconSvg: diamond('#0a0908', '#d4af7a'),
  },
  {
    id: 'minimal',
    label: 'Minimal',
    pageBg: '#f4f1ea',
    pageGradient:
      'radial-gradient(circle at 50% -10%, rgba(154,123,76,0.10), transparent 45%), radial-gradient(circle at 15% 85%, rgba(0,0,0,0.03), transparent 40%)',
    texture: 'none',
    heading: '#1a1815',
    text: '#4a463f',
    muted: '#8a8478',
    accent: '#9a7b4c',
    cardBg: 'rgba(255, 255, 255, 0.65)',
    cardBorder: 'rgba(26, 24, 21, 0.10)',
    cardHoverBorder: 'rgba(154, 123, 76, 0.55)',
    cardText: '#1a1815',
    cardMuted: '#6b665d',
    hairline: 'rgba(26, 24, 21, 0.14)',
    fontHeading: SERIF,
    fontBody: SANS,
    dot: '#9a7b4c',
    faviconSvg: diamond('#f4f1ea', '#1a1815'),
  },
  {
    id: 'mono',
    label: 'Mono',
    pageBg: '#000000',
    pageGradient:
      'radial-gradient(circle at 50% -10%, rgba(255,255,255,0.08), transparent 45%), radial-gradient(circle at 80% 90%, rgba(255,255,255,0.04), transparent 40%)',
    texture: 'none',
    heading: '#f0f0f0',
    text: '#999999',
    muted: '#555555',
    accent: '#c0c0c0',
    cardBg: 'rgba(16, 16, 16, 0.6)',
    cardBorder: 'rgba(255, 255, 255, 0.10)',
    cardHoverBorder: 'rgba(255, 255, 255, 0.45)',
    cardText: '#f0f0f0',
    cardMuted: '#777777',
    hairline: 'rgba(255, 255, 255, 0.14)',
    fontHeading: SERIF,
    fontBody: SANS,
    dot: '#c0c0c0',
    faviconSvg: diamond('#000000', '#c0c0c0'),
  },
]
