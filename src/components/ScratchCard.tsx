import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'

const BRUSH = 26
const THRESHOLD = 0.45

function star(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x, y - r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.quadraticCurveTo(x, y, x, y + r)
  ctx.quadraticCurveTo(x, y, x - r, y)
  ctx.quadraticCurveTo(x, y, x, y - r)
  ctx.fill()
}

function paintFoil(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.globalCompositeOperation = 'source-over'
  const bg = ctx.createLinearGradient(0, 0, w, h)
  bg.addColorStop(0, '#1A3B66')
  bg.addColorStop(0.55, '#285284')
  bg.addColorStop(1, '#1D406E')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // metallic grain
  for (let i = 0; i < w * h * 0.03; i++) {
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.06})`
    ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1)
  }
  // satin sheen
  const sh = ctx.createLinearGradient(0, 0, w, h * 0.6)
  sh.addColorStop(0.2, 'rgba(255,255,255,0)')
  sh.addColorStop(0.45, 'rgba(255,255,255,0.10)')
  sh.addColorStop(0.6, 'rgba(255,255,255,0)')
  ctx.fillStyle = sh
  ctx.fillRect(0, 0, w, h)

  // gold star speckle
  for (let i = 0; i < 46; i++) {
    const a = 0.35 + Math.random() * 0.6
    ctx.fillStyle = `rgba(230,200,117,${a})`
    ctx.beginPath()
    ctx.arc(Math.random() * w, Math.random() * h, 0.4 + Math.random() * 1.1, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.fillStyle = 'rgba(246,227,166,0.85)'
  for (let i = 0; i < 7; i++) star(ctx, Math.random() * w, Math.random() * h, 2 + Math.random() * 2.5)

  // hairline gold border
  ctx.strokeStyle = 'rgba(230,200,117,0.45)'
  ctx.lineWidth = 0.75
  ctx.beginPath()
  ctx.roundRect(7, 7, w - 14, h - 14, 11)
  ctx.stroke()

  // label
  const label = 'SCRATCH TO REVEAL'
  ctx.font = '600 14px Cinzel, serif'
  ;(ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '3px'
  const tw = ctx.measureText(label).width
  const gold = ctx.createLinearGradient(w / 2 - tw / 2, 0, w / 2 + tw / 2, 0)
  gold.addColorStop(0, '#C59B43')
  gold.addColorStop(0.5, '#F6E3A6')
  gold.addColorStop(1, '#C59B43')
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.shadowColor = 'rgba(230,200,117,0.55)'
  ctx.shadowBlur = 10
  ctx.fillStyle = gold
  ctx.fillText(label, w / 2 + 1.5, h / 2)
  ctx.fillStyle = '#E6C875'
  star(ctx, w / 2 - tw / 2 - 14, h / 2, 5.5)
  star(ctx, w / 2 + tw / 2 + 16, h / 2, 5.5)
  ctx.shadowBlur = 0
}

export default function ScratchCard({ children, onReveal }: { children: ReactNode; onReveal: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const last = useRef<{ x: number; y: number } | null>(null)
  const lastCheck = useRef(0)
  const startedRef = useRef(false)
  const [started, setStarted] = useState(false)
  const [revealed, setRevealed] = useState(false)

  const setup = useCallback(async () => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const { width, height } = wrap.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 3)
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    try {
      await document.fonts.load('600 14px Cinzel')
    } catch {
      /* fall back to serif */
    }
    if (startedRef.current) return
    paintFoil(ctx, width, height)
  }, [])

  useEffect(() => {
    setup()
    const onResize = () => !startedRef.current && setup()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [setup])

  const stamp = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, BRUSH)
    g.addColorStop(0, 'rgba(0,0,0,1)')
    g.addColorStop(0.6, 'rgba(0,0,0,1)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(x, y, BRUSH, 0, Math.PI * 2)
    ctx.fill()
  }

  const scratchTo = (x: number, y: number) => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    ctx.globalCompositeOperation = 'destination-out'
    const from = last.current ?? { x, y }
    const dist = Math.hypot(x - from.x, y - from.y)
    const steps = Math.max(1, Math.ceil(dist / 5))
    for (let i = 1; i <= steps; i++) stamp(ctx, from.x + ((x - from.x) * i) / steps, from.y + ((y - from.y) * i) / steps)
    last.current = { x, y }
  }

  const checkCleared = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || revealed) return
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let clear = 0
    let total = 0
    for (let i = 3; i < data.length; i += 4 * 8) {
      total++
      if (data[i] < 128) clear++
    }
    if (clear / total >= THRESHOLD) {
      setRevealed(true)
      onReveal()
    }
  }

  const pos = (e: PointerEvent) => {
    const r = canvasRef.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  return (
    <div ref={wrapRef} className="relative h-[156px] w-full overflow-hidden rounded-2xl shadow-[0_22px_44px_-18px_rgba(21,42,71,0.45),0_2px_6px_rgba(21,42,71,0.08)]">
      {/* Revealed card */}
      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(130%_110%_at_50%_0%,#FFFDF8_0%,#F7EEDF_70%,#F1E4CE_100%)] shadow-[inset_0_0_36px_rgba(230,200,117,0.28)]">
        <div className="absolute inset-[6px] rounded-xl border border-gold/40" />
        <div className="relative flex h-full flex-col items-center justify-center px-5 text-center">{children}</div>
      </div>

      {/* Scratch foil */}
      <canvas
        ref={canvasRef}
        aria-label="Scratch to reveal the wedding date"
        role="img"
        className="absolute inset-0 h-full w-full cursor-grab rounded-2xl transition-opacity duration-700 ease-out active:cursor-grabbing"
        style={{ touchAction: 'none', opacity: revealed ? 0 : 1, pointerEvents: revealed ? 'none' : 'auto' }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          if (!startedRef.current) {
            startedRef.current = true
            setStarted(true)
          }
          last.current = null
          const p = pos(e)
          scratchTo(p.x, p.y)
        }}
        onPointerMove={(e) => {
          if (!last.current) return
          const p = pos(e)
          scratchTo(p.x, p.y)
          const now = performance.now()
          if (now - lastCheck.current > 120) {
            lastCheck.current = now
            checkCleared()
          }
        }}
        onPointerUp={() => {
          last.current = null
          checkCleared()
        }}
        onPointerCancel={() => (last.current = null)}
      />

      {/* Pre-scratch hint */}
      <div className={`pointer-events-none absolute inset-0 overflow-hidden rounded-2xl transition-opacity duration-500 ${started ? 'opacity-0' : 'opacity-100'}`} aria-hidden>
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent" style={{ animation: 'sheen 3.6s ease-in-out infinite' }} />
        <div className="absolute bottom-5 left-1/2 -ml-2" style={{ animation: 'swipe-hint 2.6s ease-in-out 0.6s infinite' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F6E3A6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.6a5 5 0 0 1-3.9-1.9L4.6 15a1.5 1.5 0 0 1 2.3-1.9L9 15" />
          </svg>
        </div>
      </div>
    </div>
  )
}
