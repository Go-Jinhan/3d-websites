// Landing page themes. Toggle between them on the gallery page to compare.
// First three are the "premium" set; the rest explore very different moods.

export interface LandingTheme {
  id: string
  label: string
  /** page background color */
  pageBg: string
  /** decorative radial glow layered over the background */
  pageGradient: string
  heading: string
  text: string
  muted: string
  /** primary accent */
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
  /** corner radius for cards / toggle (e.g. '2px', '16px') */
  radius: string
  /** italicize the hero heading (looks right only for the serif themes) */
  headingItalic: boolean
  /** uppercase the hero heading */
  headingUpper: boolean
  /** small dot color shown in the theme toggle */
  dot: string
  faviconSvg: string
}

const SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif"
const SANS = "'Inter', system-ui, -apple-system, sans-serif"
const GROTESK = "'Space Grotesk', 'Inter', sans-serif"
const MONO = "'Space Mono', ui-monospace, monospace"
const ROUND = "'Poppins', 'Inter', sans-serif"

// A wireframe diamond — reads as both "3D" and "jewel". Used for the favicon.
const diamond = (bg: string, line: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
  `<rect width="32" height="32" rx="7" fill="${bg}"/>` +
  `<path d="M16 4.5 L27 16 L16 27.5 L5 16 Z" fill="none" stroke="${line}" stroke-width="1.1"/>` +
  `<path d="M5 16 L16 11.5 L27 16 L16 20.5 Z" fill="none" stroke="${line}" stroke-width="0.8" opacity="0.6"/>` +
  `<line x1="16" y1="4.5" x2="16" y2="27.5" stroke="${line}" stroke-width="0.5" opacity="0.45"/>` +
  `</svg>`

export const landingThemes: LandingTheme[] = [
  // ───────────────────────── Premium set ─────────────────────────
  {
    id: 'luxury',
    label: 'Luxury',
    pageBg: '#0a0908',
    pageGradient:
      'radial-gradient(circle at 50% -10%, rgba(212,175,122,0.10), transparent 45%), radial-gradient(circle at 85% 90%, rgba(212,175,122,0.05), transparent 40%)',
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
    radius: '2px',
    headingItalic: true,
    headingUpper: false,
    dot: '#d4af7a',
    faviconSvg: diamond('#0a0908', '#d4af7a'),
  },
  {
    id: 'minimal',
    label: 'Minimal',
    pageBg: '#f4f1ea',
    pageGradient:
      'radial-gradient(circle at 50% -10%, rgba(154,123,76,0.10), transparent 45%), radial-gradient(circle at 15% 85%, rgba(0,0,0,0.03), transparent 40%)',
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
    radius: '2px',
    headingItalic: true,
    headingUpper: false,
    dot: '#9a7b4c',
    faviconSvg: diamond('#f4f1ea', '#1a1815'),
  },
  {
    id: 'mono',
    label: 'Mono',
    pageBg: '#000000',
    pageGradient:
      'radial-gradient(circle at 50% -10%, rgba(255,255,255,0.08), transparent 45%), radial-gradient(circle at 80% 90%, rgba(255,255,255,0.04), transparent 40%)',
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
    radius: '2px',
    headingItalic: true,
    headingUpper: false,
    dot: '#c0c0c0',
    faviconSvg: diamond('#000000', '#c0c0c0'),
  },

  // ───────────────────────── Other moods ─────────────────────────
  {
    id: 'neon',
    label: 'Neon',
    pageBg: '#05050c',
    pageGradient:
      'radial-gradient(circle at 50% -5%, rgba(0,255,255,0.12), transparent 45%), radial-gradient(circle at 85% 90%, rgba(170,0,255,0.12), transparent 45%)',
    heading: '#ffffff',
    text: '#8b9cc8',
    muted: '#4a5578',
    accent: '#00ffff',
    cardBg: 'rgba(10, 12, 28, 0.6)',
    cardBorder: 'rgba(0, 255, 255, 0.2)',
    cardHoverBorder: 'rgba(0, 255, 255, 0.7)',
    cardText: '#ffffff',
    cardMuted: '#7080b0',
    hairline: 'rgba(0, 255, 255, 0.22)',
    fontHeading: GROTESK,
    fontBody: MONO,
    radius: '6px',
    headingItalic: false,
    headingUpper: true,
    dot: '#00ffff',
    faviconSvg: diamond('#05050c', '#00ffff'),
  },
  {
    id: 'vaporwave',
    label: 'Vapor',
    pageBg: '#2a1245',
    pageGradient:
      'radial-gradient(circle at 50% 0%, rgba(255,113,206,0.25), transparent 50%), radial-gradient(circle at 50% 100%, rgba(1,205,254,0.18), transparent 50%)',
    heading: '#ffffff',
    text: '#d6b8f0',
    muted: '#9a7bc0',
    accent: '#ff71ce',
    cardBg: 'rgba(45, 20, 75, 0.5)',
    cardBorder: 'rgba(255, 113, 206, 0.28)',
    cardHoverBorder: 'rgba(1, 205, 254, 0.7)',
    cardText: '#ffffff',
    cardMuted: '#b89dd8',
    hairline: 'rgba(255, 113, 206, 0.3)',
    fontHeading: GROTESK,
    fontBody: ROUND,
    radius: '10px',
    headingItalic: false,
    headingUpper: true,
    dot: '#ff71ce',
    faviconSvg: diamond('#2a1245', '#ff71ce'),
  },
  {
    id: 'brutalist',
    label: 'Brutal',
    pageBg: '#f5f4f0',
    pageGradient: 'none',
    heading: '#0d0d0d',
    text: '#1a1a1a',
    muted: '#555555',
    accent: '#ff3b00',
    cardBg: '#ffffff',
    cardBorder: '#0d0d0d',
    cardHoverBorder: '#ff3b00',
    cardText: '#0d0d0d',
    cardMuted: '#444444',
    hairline: '#0d0d0d',
    fontHeading: MONO,
    fontBody: MONO,
    radius: '0px',
    headingItalic: false,
    headingUpper: true,
    dot: '#ff3b00',
    faviconSvg: diamond('#f5f4f0', '#0d0d0d'),
  },
  {
    id: 'pop',
    label: 'Pop',
    pageBg: '#fef6e4',
    pageGradient:
      'radial-gradient(circle at 80% 10%, rgba(245,130,174,0.25), transparent 45%), radial-gradient(circle at 10% 90%, rgba(140,200,255,0.25), transparent 45%)',
    heading: '#001858',
    text: '#172c66',
    muted: '#6b7aa3',
    accent: '#f582ae',
    cardBg: 'rgba(255, 255, 255, 0.8)',
    cardBorder: 'rgba(0, 24, 88, 0.12)',
    cardHoverBorder: '#f582ae',
    cardText: '#001858',
    cardMuted: '#5a6a99',
    hairline: 'rgba(0, 24, 88, 0.14)',
    fontHeading: ROUND,
    fontBody: ROUND,
    radius: '18px',
    headingItalic: false,
    headingUpper: false,
    dot: '#f582ae',
    faviconSvg: diamond('#fef6e4', '#f582ae'),
  },
  {
    id: 'organic',
    label: 'Earth',
    pageBg: '#1f1d18',
    pageGradient:
      'radial-gradient(circle at 50% -10%, rgba(138,154,91,0.12), transparent 45%), radial-gradient(circle at 85% 90%, rgba(193,124,84,0.10), transparent 45%)',
    heading: '#ece4d4',
    text: '#a89f8c',
    muted: '#6f6757',
    accent: '#a3b07a',
    cardBg: 'rgba(38, 35, 28, 0.6)',
    cardBorder: 'rgba(163, 176, 122, 0.18)',
    cardHoverBorder: 'rgba(193, 124, 84, 0.6)',
    cardText: '#ece4d4',
    cardMuted: '#8f8674',
    hairline: 'rgba(163, 176, 122, 0.22)',
    fontHeading: SERIF,
    fontBody: SANS,
    radius: '4px',
    headingItalic: true,
    headingUpper: false,
    dot: '#a3b07a',
    faviconSvg: diamond('#1f1d18', '#a3b07a'),
  },
  {
    id: 'terminal',
    label: 'Terminal',
    pageBg: '#0a0e0a',
    pageGradient: 'radial-gradient(circle at 50% 0%, rgba(0,255,102,0.08), transparent 50%)',
    heading: '#00ff66',
    text: '#33cc66',
    muted: '#1f7a3d',
    accent: '#00ff66',
    cardBg: 'rgba(8, 18, 10, 0.7)',
    cardBorder: 'rgba(0, 255, 102, 0.25)',
    cardHoverBorder: 'rgba(0, 255, 102, 0.8)',
    cardText: '#00ff66',
    cardMuted: '#2a9a52',
    hairline: 'rgba(0, 255, 102, 0.25)',
    fontHeading: MONO,
    fontBody: MONO,
    radius: '0px',
    headingItalic: false,
    headingUpper: true,
    dot: '#00ff66',
    faviconSvg: diamond('#0a0e0a', '#00ff66'),
  },
]
