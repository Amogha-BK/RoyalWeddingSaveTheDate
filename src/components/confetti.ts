const COLORS = ['#1E3A5F', '#152A47', '#C59B43', '#E6C875', '#E89A9C', '#F4B6B2', '#FAF4EA', '#F3E7D3']

/** Paper confetti shower confined to the 430px invitation frame (~3.5s). */
export function launchConfetti(duration = 3500) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const w = Math.min(430, window.innerWidth)
  const h = window.innerHeight
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const canvas = document.createElement('canvas')
  canvas.width = w * dpr
  canvas.height = h * dpr
  Object.assign(canvas.style, {
    position: 'fixed',
    top: '0',
    left: '50%',
    transform: 'translateX(-50%)',
    width: `${w}px`,
    height: `${h}px`,
    pointerEvents: 'none',
    zIndex: '60',
  })
  document.body.appendChild(canvas)
  const ctx = canvas.getContext('2d')!
  ctx.scale(dpr, dpr)

  const parts = Array.from({ length: 150 }, (_, i) => {
    const burst = i < 50
    return {
      x: burst ? w / 2 + (Math.random() - 0.5) * 60 : Math.random() * w,
      y: burst ? h * 0.42 : -20 - Math.random() * h * 0.5,
      vx: burst ? (Math.random() - 0.5) * 9 : (Math.random() - 0.5) * 1.2,
      vy: burst ? -4 - Math.random() * 6 : 1.5 + Math.random() * 2,
      w: 5 + Math.random() * 5,
      h: 8 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2,
      tilt: Math.random() * Math.PI * 2,
      vt: 0.05 + Math.random() * 0.12,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      circle: Math.random() < 0.22,
    }
  })

  const t0 = performance.now()
  const frame = (now: number) => {
    const t = now - t0
    ctx.clearRect(0, 0, w, h)
    const fade = t > duration - 1000 ? Math.max(0, (duration - t) / 1000) : 1
    for (const p of parts) {
      p.vy = Math.min(p.vy + 0.07, 3.2)
      p.vx *= 0.985
      p.x += p.vx + Math.sin(p.tilt) * 0.6
      p.y += p.vy
      p.rot += p.vr
      p.tilt += p.vt
      ctx.save()
      ctx.globalAlpha = fade
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.scale(1, Math.cos(p.tilt))
      ctx.fillStyle = p.color
      if (p.circle) {
        ctx.beginPath()
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2)
        ctx.fill()
      } else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
      if (p.color === '#FAF4EA' || p.color === '#F3E7D3') {
        ctx.strokeStyle = 'rgba(197,155,67,0.5)'
        ctx.lineWidth = 0.6
        if (!p.circle) ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h)
      }
      ctx.restore()
    }
    if (t < duration) requestAnimationFrame(frame)
    else canvas.remove()
  }
  requestAnimationFrame(frame)
}
