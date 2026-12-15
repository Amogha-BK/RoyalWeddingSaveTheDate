import { useId, useMemo } from 'react'

const HEART = 'M60 104 C 22 80, 5 58, 6 35 C 7 15, 23 4, 40 6 C 50 7, 56 13, 60 22 C 64 13, 70 7, 80 6 C 97 4, 113 15, 114 35 C 115 58, 98 80, 60 104 Z'

export function GoldHeart({ size = 8, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 110" className={className} aria-hidden>
      <path d={HEART} fill="#C59B43" />
    </svg>
  )
}

export function HeartDivider({ width = 'w-14', className = '' }: { width?: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 ${className}`} aria-hidden>
      <span className={`h-px ${width} bg-gradient-to-r from-transparent to-gold/80`} />
      <GoldHeart size={9} />
      <span className={`h-px ${width} bg-gradient-to-l from-transparent to-gold/80`} />
    </div>
  )
}

export function FloralDivider({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 16" className={`h-3.5 w-36 ${className}`} aria-hidden>
      <g fill="none" stroke="#C59B43" strokeWidth="0.8" strokeLinecap="round">
        <path d="M4 8 H58" opacity="0.7" />
        <path d="M102 8 H156" opacity="0.7" />
        <path d="M58 8 C 64 2, 70 2, 72 8 C 70 13, 64 13, 62 9" />
        <path d="M102 8 C 96 2, 90 2, 88 8 C 90 13, 96 13, 98 9" />
      </g>
      <path d="M80 2 L84 8 L80 14 L76 8 Z" fill="#C59B43" />
      <circle cx="70" cy="8" r="1" fill="#C59B43" />
      <circle cx="90" cy="8" r="1" fill="#C59B43" />
    </svg>
  )
}

export function HeartArrows({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 30" className={`h-6 w-28 ${className}`} aria-hidden>
      <g stroke="#C59B43" strokeWidth="0.9" fill="none" strokeLinecap="round">
        <path d="M8 22 L112 8" />
        <path d="M8 8 L112 22" />
        <path d="M8 22 l6 -4 M8 22 l7 1" />
        <path d="M8 8 l7 -1 M8 8 l6 4" />
        <path d="M106 7 l6 1 l-4 5" />
        <path d="M106 23 l6 -1 l-4 -5" />
      </g>
      <g transform="translate(50 4) scale(0.17)">
        <path d={HEART} fill="#C59B43" />
      </g>
    </svg>
  )
}

function Laurel({ side }: { side: 1 | -1 }) {
  const leaves = useMemo(() => {
    const out: { x: number; y: number; r: number }[] = []
    for (let i = 0; i < 7; i++) {
      const a = ((200 + i * 20) * Math.PI) / 180
      const ang = side === 1 ? a : Math.PI - a
      out.push({ x: 60 + Math.cos(ang) * 25, y: 52 - Math.sin(ang) * 25, r: (ang * 180) / Math.PI + (side === 1 ? 90 : -90) })
    }
    return out
  }, [side])
  return (
    <g>
      {leaves.map((l, i) => (
        <ellipse key={i} cx={l.x} cy={l.y} rx="2.4" ry="5.2" transform={`rotate(${-l.r + (side === 1 ? 30 : -30)} ${l.x} ${l.y})`} />
      ))}
    </g>
  )
}

export function WaxSeal({ monogram, size = 104 }: { monogram: string; size?: number }) {
  const id = useId().replace(/:/g, '')
  const [a, b] = monogram.split('|').map((s) => s.trim())
  return (
    <svg width={size} height={(size * 110) / 120} viewBox="0 0 120 110" className="overflow-visible" aria-hidden>
      <defs>
        <radialGradient id={`g-${id}`} cx="38%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#F6E3A6" />
          <stop offset="35%" stopColor="#E6C875" />
          <stop offset="70%" stopColor="#C59B43" />
          <stop offset="100%" stopColor="#8E6B23" />
        </radialGradient>
        <linearGradient id={`in-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B88A33" />
          <stop offset="50%" stopColor="#D9B45E" />
          <stop offset="100%" stopColor="#EED497" />
        </linearGradient>
        <linearGradient id={`sh-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`c-${id}`}>
          <path d={HEART} />
        </clipPath>
        <filter id={`d-${id}`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#5a3f10" floodOpacity="0.35" />
        </filter>
      </defs>
      {/* wax rim */}
      <g filter={`url(#d-${id})`}>
        <path d={HEART} fill={`url(#g-${id})`} transform="translate(60 55) scale(1.06) translate(-60 -55)" />
        <path d={HEART} fill={`url(#g-${id})`} />
      </g>
      {/* embossed inner field */}
      <path d={HEART} fill={`url(#in-${id})`} transform="translate(60 55) scale(0.8) translate(-60 -55)" />
      <path d={HEART} fill="none" stroke="#FBEFC6" strokeOpacity="0.7" strokeWidth="1" transform="translate(60.6 55.8) scale(0.8) translate(-60 -55)" />
      <path d={HEART} fill="none" stroke="#7A5A1C" strokeOpacity="0.55" strokeWidth="1" transform="translate(60 55) scale(0.8) translate(-60 -55)" />
      {/* laurel */}
      <g fill="#8E6B23" opacity="0.85">
        <Laurel side={1} />
        <Laurel side={-1} />
      </g>
      {/* monogram plaque */}
      <rect x="45" y="39" width="30" height="24" rx="4" fill="none" stroke="#7A5A1C" strokeWidth="1" opacity="0.8" />
      <text x="60" y="56.5" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="12" fontWeight="600" fill="#6B4E17" letterSpacing="0.5">
        {a}
        <tspan dx="1.5" dy="-0.5" fontSize="11" fill="#7A5A1C">|</tspan>
        <tspan dx="1.5" dy="0.5">{b}</tspan>
      </text>
      <text x="60" y="55.7" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="12" fontWeight="600" fill="#F6E3A6" opacity="0.35" letterSpacing="0.5">
        {a}
        <tspan dx="1.5" dy="-0.5" fontSize="11">|</tspan>
        <tspan dx="1.5" dy="0.5">{b}</tspan>
      </text>
      {/* looping metallic sheen */}
      <g clipPath={`url(#c-${id})`}>
        <rect x="0" y="-10" width="40" height="130" fill={`url(#sh-${id})`} style={{ animation: 'sheen 3.8s ease-in-out infinite', transformBox: 'fill-box' }} />
      </g>
    </svg>
  )
}
