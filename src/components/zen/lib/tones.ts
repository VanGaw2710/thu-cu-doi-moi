/**
 * Bảng màu "Theme" dùng chung cho Badge · Avatar · Dock Icon (ZEN: Theme= + Background=Solid|Subtle).
 * Map tĩnh nguyên tên class (Tailwind không sinh class ghép động).
 * Nguồn token: Color/Background/Support/{Hue}/{Solid,Subtle} · Color/Content/Support/{Hue}/Strongest · Color/Content/On-Colors
 * Lưu ý Figma: hue "Green" = ramp Grass, "Red" = ramp Tomato.
 */
export const HUES = ['red', 'orange', 'yellow', 'brown', 'green', 'teal', 'cyan', 'blue', 'indigo', 'violet', 'purple', 'plum', 'pink', 'crimson', 'golden'] as const;
export type Hue = (typeof HUES)[number];
export type Tone = Hue | 'accent' | 'neutral' | 'inverse' | 'on-color' | 'pale';
export type ToneVariant = 'solid' | 'subtle';

export const TONE_SOLID: Record<Tone, string> = {
  red: 'bg-bg-support-red-solid text-content-on-colors',
  orange: 'bg-bg-support-orange-solid text-content-on-colors',
  yellow: 'bg-bg-support-yellow-solid text-content-on-brights',
  brown: 'bg-bg-support-brown-solid text-content-on-colors',
  green: 'bg-bg-support-green-solid text-content-on-colors',
  teal: 'bg-bg-support-teal-solid text-content-on-colors',
  cyan: 'bg-bg-support-cyan-solid text-content-on-colors',
  blue: 'bg-bg-support-blue-solid text-content-on-colors',
  indigo: 'bg-bg-support-indigo-solid text-content-on-colors',
  violet: 'bg-bg-support-violet-solid text-content-on-colors',
  purple: 'bg-bg-support-purple-solid text-content-on-colors',
  plum: 'bg-bg-support-plum-solid text-content-on-colors',
  pink: 'bg-bg-support-pink-solid text-content-on-colors',
  crimson: 'bg-bg-support-crimson-solid text-content-on-colors',
  golden: 'bg-bg-support-golden-solid text-content-on-colors',
  accent: 'bg-bg-accent-solid text-content-on-accent',
  neutral: 'bg-bg-neutral-solid text-content-inverse-strongest',
  inverse: 'bg-bg-inverse-solid text-content-neutral-strongest',
  'on-color': 'bg-bg-white-solid text-content-on-white-overlay-strongest',
  pale: 'bg-bg-neutral-pale text-content-neutral-strongest',
};

export const TONE_SUBTLE: Record<Tone, string> = {
  red: 'bg-bg-support-red-subtle text-content-support-red-strongest',
  orange: 'bg-bg-support-orange-subtle text-content-support-orange-strongest',
  yellow: 'bg-bg-support-yellow-subtle text-content-support-yellow-strongest',
  brown: 'bg-bg-support-brown-subtle text-content-support-brown-strongest',
  green: 'bg-bg-support-green-subtle text-content-support-green-strongest',
  teal: 'bg-bg-support-teal-subtle text-content-support-teal-strongest',
  cyan: 'bg-bg-support-cyan-subtle text-content-support-cyan-strongest',
  blue: 'bg-bg-support-blue-subtle text-content-support-blue-strongest',
  indigo: 'bg-bg-support-indigo-subtle text-content-support-indigo-strongest',
  violet: 'bg-bg-support-violet-subtle text-content-support-violet-strongest',
  purple: 'bg-bg-support-purple-subtle text-content-support-purple-strongest',
  plum: 'bg-bg-support-plum-subtle text-content-support-plum-strongest',
  pink: 'bg-bg-support-pink-subtle text-content-support-pink-strongest',
  crimson: 'bg-bg-support-crimson-subtle text-content-support-crimson-strongest',
  golden: 'bg-bg-support-golden-subtle text-content-support-golden-strongest',
  accent: 'bg-bg-accent-subtle text-content-accent-strongest',
  neutral: 'bg-bg-neutral-subtle text-content-neutral-strongest',
  inverse: 'bg-bg-inverse-subtle text-content-inverse-strongest',
  'on-color': 'bg-bg-white-overlay text-content-on-dark-overlay-strongest',
  pale: 'bg-bg-neutral-pale text-content-neutral-strongest',
};

export const toneClass = (tone: Tone, variant: ToneVariant) => (variant === 'solid' ? TONE_SOLID : TONE_SUBTLE)[tone];
