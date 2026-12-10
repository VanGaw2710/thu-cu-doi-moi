/** Đọc motion token từ CSS cho Web Animations API (element.animate) — giữ 1 nguồn sự thật với tokens.css */
type Duration = 'instant' | 'fast' | 'base' | 'slow' | 'slower';
type Easing = 'standard' | 'smooth' | 'emphasized' | 'spring' | 'bounce' | 'exit'; // emphasized · spring · bounce: CHỈ cảnh báo

const read = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export const motionMs = (d: Duration) => parseFloat(read(`--motion-${d}`)) || 0;
export const motionEase = (e: Easing) => read(`--ease-${e}`) || 'ease';
