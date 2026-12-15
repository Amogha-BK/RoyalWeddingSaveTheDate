import { useMemo, type CSSProperties } from 'react'

const PETAL_COLORS = ['#E89A9C', '#F2C094', '#F4B6B2', '#EDA7A0', '#F7D0B5']

function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

export function Petals({ count = 10, seed = 1, className = '' }: { count?: number; seed?: number; className?: string }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = (k: number) => rand(seed * 100 + i * 7 + k)
        return {
          left: r(1) * 100,
          size: 8 + r(2) * 9,
          dur: 13 + r(3) * 10,
          delay: -r(4) * 22,
          sway: 3 + r(5) * 3,
          dx: (r(6) - 0.3) * 120,
          rot: 180 + r(7) * 360,
          color: PETAL_COLORS[Math.floor(r(8) * PETAL_COLORS.length)],
          o: 0.55 + r(9) * 0.35,
        }
      }),
    [count, seed],
  )
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {petals.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 block will-change-transform"
          style={
            {
              left: `${p.left}%`,
              animation: `petal-fall ${p.dur}s linear ${p.delay}s infinite`,
              '--dx': `${p.dx}px`,
              '--rot': `${p.rot}deg`,
              '--o': p.o,
            } as CSSProperties
          }
        >
          <span className="block" style={{ animation: `petal-sway ${p.sway}s ease-in-out infinite` }}>
            <svg width={p.size} height={p.size * 0.8} viewBox="0 0 20 16">
              <path d="M10 1 C 17 1, 20 8, 15 13 C 12 16, 6 16, 3 12 C -1 7, 4 1, 10 1 Z" fill={p.color} />
              <path d="M10 2 C 9 7, 8 11, 6 14" stroke="#fff" strokeOpacity="0.35" strokeWidth="0.8" fill="none" />
            </svg>
          </span>
        </span>
      ))}
    </div>
  )
}

export function GoldDust({ count = 14, seed = 3, className = '' }: { count?: number; seed?: number; className?: string }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = (k: number) => rand(seed * 50 + i * 11 + k)
        return { x: r(1) * 100, y: r(2) * 100, s: 2 + r(3) * 3, d: 2.5 + r(4) * 3, delay: -r(5) * 5 }
      }),
    [count, seed],
  )
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: d.s,
            height: d.s,
            background: 'radial-gradient(circle, #FFF4C8 0%, #E6C875 45%, rgba(197,155,67,0) 75%)',
            boxShadow: '0 0 6px rgba(230,200,117,0.8)',
            animation: `twinkle ${d.d}s ease-in-out ${d.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

export function Birds({ className = '' }: { className?: string }) {
  const birds = [
    { top: 7, dur: 34, delay: -6, scale: 1 },
    { top: 10, dur: 34, delay: -6.6, scale: 0.75 },
    { top: 16, dur: 46, delay: -25, scale: 0.6 },
  ]
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {birds.map((b, i) => (
        <span
          key={i}
          className="absolute left-0 block"
          style={{ top: `${b.top}%`, animation: `glide ${b.dur}s linear ${b.delay}s infinite` }}
        >
          <svg width={22 * b.scale} height={10 * b.scale} viewBox="0 0 22 10" style={{ animation: `flap ${0.9 + i * 0.15}s ease-in-out infinite` }}>
            <path d="M1 3 Q 6 0, 11 6 Q 16 0, 21 3" stroke="#3b4a5c" strokeOpacity="0.55" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          </svg>
        </span>
      ))}
    </div>
  )
}
