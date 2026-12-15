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

/** Laurel wreath branches computed along an arc around the monogram. */
function useLaurel() {
  return useMemo(() => {
    const cx = 60
    const cy = 52
    const r = 26
    const leaves: { x: number; y: number; rot: number; s: number }[] = []
    const n = 9
    for (let i = 0; i < n; i++) {
      const deg = 102 + i * 13.5
      const t = (deg * Math.PI) / 180
      const out = i % 2 === 0 ? 2.6 : -2.6
      const x = cx + (r + out) * Math.cos(t)
      const y = cy + (r + out) * Math.sin(t)
      const tangent = deg + 90 // direction of travel along the arc
      const rot = tangent - 90 + (i % 2 === 0 ? -32 : 32)
      leaves.push({ x, y, rot, s: 1 - i * 0.035 })
    }
    const a0 = (98 * Math.PI) / 180
    const a1 = (214 * Math.PI) / 180
    const stem = `M ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`
    return { leaves, stem }
  }, [])
}

export function WaxSeal({ monogram, size = 124 }: { monogram: string; size?: number }) {
  const id = useId().replace(/:/g, '')
  const [a, b] = monogram.split('|').map((s) => s.trim())
  const { leaves, stem } = useLaurel()
  const inner = 'translate(60 55) scale(0.78) translate(-60 -55)'

  const wreath = (
    <>
      {[1, -1].map((side) => (
        <g key={side} transform={side === -1 ? 'translate(120 0) scale(-1 1)' : undefined}>
          <path d={stem} fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
          {leaves.map((l, i) => (
            <ellipse key={i} cx={l.x} cy={l.y} rx={1.9 * l.s} ry={4.6 * l.s} transform={`rotate(${l.rot} ${l.x} ${l.y})`} fill="currentColor" />
          ))}
        </g>
      ))}
      <path d="M57 80 L60 83 L63 80" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="43" y="38.5" width="34" height="27" rx="4" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <text x="60" y="57.2" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="14.5" fontWeight="600" fill="currentColor">
        {a}
        <tspan dx="2" fontWeight="400" fontSize="13">|</tspan>
        <tspan dx="2">{b}</tspan>
      </text>
    </>
  )

  return (
    <svg width={size} height={(size * 110) / 120} viewBox="0 0 120 110" className="overflow-visible" aria-hidden>
      <defs>
        <radialGradient id={`wax-${id}`} cx="36%" cy="26%" r="85%">
          <stop offset="0%" stopColor="#FBEBB5" />
          <stop offset="28%" stopColor="#E9CC7C" />
          <stop offset="62%" stopColor="#C99E45" />
          <stop offset="100%" stopColor="#7E5C1C" />
        </radialGradient>
        <linearGradient id={`well-${id}`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#A87C2C" />
          <stop offset="45%" stopColor="#CFA752" />
          <stop offset="100%" stopColor="#EBD08C" />
        </linearGradient>
        <linearGradient id={`sh-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`c-${id}`}>
          <path d={HEART} transform="translate(60 55) scale(1.08) translate(-60 -55)" />
        </clipPath>
        {/* molten, slightly irregular wax edge */}
        <filter id={`melt-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* 3D metallic lighting */}
        <filter id={`lit-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="b" />
          <feSpecularLighting in="b" surfaceScale="5" specularConstant="1" specularExponent="24" lightingColor="#FFF4D2" result="s">
            <fePointLight x="18" y="-24" z="95" />
          </feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="si" />
          <feComposite in="SourceGraphic" in2="si" operator="arithmetic" k1="0" k2="1" k3="0.6" k4="0" />
        </filter>
        <filter id={`drop-${id}`} x="-40%" y="-40%" width="180%" height="190%">
          <feDropShadow dx="0" dy="3" stdDeviation="2" floodColor="#4a3208" floodOpacity="0.35" />
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#4a3208" floodOpacity="0.28" />
        </filter>
      </defs>

      <g filter={`url(#drop-${id})`}>
        {/* wax body */}
        <g filter={`url(#lit-${id})`}>
          <path d={HEART} fill={`url(#wax-${id})`} filter={`url(#melt-${id})`} transform="translate(60 55) scale(1.1) translate(-60 -55)" />
        </g>
        {/* pressed well */}
        <path d={HEART} fill={`url(#well-${id})`} transform={inner} />
        <path d={HEART} fill="none" stroke="#6E4F14" strokeOpacity="0.6" strokeWidth="1.4" transform={`translate(-0.3 -0.6) ${inner}`} />
        <path d={HEART} fill="none" stroke="#FFF2C7" strokeOpacity="0.75" strokeWidth="1" transform={`translate(0.4 0.9) ${inner}`} />
        {/* engraved wreath + monogram: shadow, highlight, face */}
        <g color="#5E4311" opacity="0.55" transform="translate(0 -0.7)">{wreath}</g>
        <g color="#FFF3CC" opacity="0.7" transform="translate(0 0.8)">{wreath}</g>
        <g color="#B28431" filter={`url(#lit-${id})`}>{wreath}</g>
      </g>

      {/* looping metallic sheen */}
      <g clipPath={`url(#c-${id})`} style={{ mixBlendMode: 'soft-light' }}>
        <rect x="0" y="-10" width="44" height="130" fill={`url(#sh-${id})`} style={{ animation: 'sheen 4.2s ease-in-out infinite', transformBox: 'fill-box' }} />
      </g>
      <g clipPath={`url(#c-${id})`}>
        <rect x="0" y="-10" width="26" height="130" fill={`url(#sh-${id})`} opacity="0.5" style={{ animation: 'sheen 4.2s ease-in-out infinite', transformBox: 'fill-box' }} />
      </g>
    </svg>
  )
}
