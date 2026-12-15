import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { motion } from 'motion/react'
import type { InvitationConfig } from '../App'
import { FloralDivider, HeartArrows, WaxSeal } from './Ornaments'
import { GoldDust } from './Ambient'

const EASE = [0.65, 0, 0.35, 1] as const
const SOFT = [0.22, 1, 0.36, 1] as const

type Props = {
  config: InvitationConfig
  onOpenStart: () => void
  /** Fired as the card leaves the envelope, so the scene behind can start revealing. */
  onRevealStart: () => void
  onOpened: () => void
}

export default function Envelope({ config, onOpenStart, onRevealStart, onOpened }: Props) {
  const [opening, setOpening] = useState(false)

  // Lock page scroll while the cover is mounted
  useEffect(() => {
    const html = document.documentElement
    const prev = [html.style.overflow, document.body.style.overflow]
    html.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    window.scrollTo(0, 0)
    return () => {
      html.style.overflow = prev[0]
      document.body.style.overflow = prev[1]
    }
  }, [])

  const open = () => {
    if (opening) return
    setOpening(true)
    onOpenStart()
    window.setTimeout(onRevealStart, 1550)
    window.setTimeout(onOpened, 2300)
  }

  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3
        const d = 50 + Math.random() * 70
        return { x: Math.cos(a) * d, y: Math.sin(a) * d - 20, s: 2 + Math.random() * 4, delay: Math.random() * 0.12 }
      }),
    [],
  )

  const tagParts = config.envelopeTagline.split(/,\s*/)

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Open the invitation"
      onClick={open}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open())}
      className="paper fixed inset-0 z-40 mx-auto h-[100dvh] w-full max-w-[430px] cursor-pointer select-none overflow-hidden outline-none"
      animate={{ opacity: opening ? 0 : 1 }}
      transition={{ delay: opening ? 1.65 : 0, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Envelope back + liner (behind the card) */}
      <motion.div
        className="env-liner pointer-events-none absolute inset-x-0 bottom-0 top-[47%]"
        animate={opening ? { y: '105%' } : { y: 0 }}
        transition={{ delay: 1.25, duration: 0.8, ease: [0.55, 0, 0.75, 0.2] }}
        aria-hidden
      />

      {/* The card: palace scene inside the envelope, lifts out on open */}
      <motion.div
        className="absolute inset-x-0 top-[5%] bottom-[24%] origin-[50%_70%] drop-shadow-[0_14px_18px_rgba(21,42,71,0.28)]"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={opening ? { opacity: 1, scale: [1, 1, 1.14], y: ['0%', '0%', '-6%'] } : { opacity: 1, scale: 1 }}
        transition={opening ? { duration: 2, times: [0, 0.6, 1], ease: SOFT } : { duration: 1.4, ease: SOFT }}
      >
        <img
          src="/art/palace.webp"
          alt="Watercolor of the Udaipur lake palace at golden hour"
          className="h-full w-full object-cover object-[50%_66%]"
          style={{ maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 14%, #000 34%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 14%, #000 34%)' }}
          draggable={false}
        />
      </motion.div>

      <GoldDust count={10} seed={9} className="top-[8%] h-[40%]" />

      {/* Top-left florals */}
      <motion.img
        src="/art/floral.webp"
        alt=""
        className="pointer-events-none absolute -left-[9%] -top-[5%] w-[60%] max-w-[270px]"
        initial={{ opacity: 0, x: -14, y: -14 }}
        animate={opening ? { opacity: 0, x: -40, y: -40 } : { opacity: 1, x: 0, y: 0 }}
        transition={{ duration: opening ? 0.9 : 1.2, ease: SOFT }}
        draggable={false}
      />

      {/* Ganesha + blessing */}
      <motion.div
        className="absolute inset-x-0 top-[9%] flex flex-col items-center"
        initial={{ opacity: 0, y: 8 }}
        animate={opening ? { opacity: 0, y: -16 } : { opacity: 1, y: 0 }}
        transition={{ duration: opening ? 0.6 : 1.1, delay: opening ? 0 : 0.2, ease: SOFT }}
      >
        <img src="/art/ganesha.webp" alt="Lord Ganesha" className="h-[clamp(44px,7svh,60px)] w-auto drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]" draggable={false} />
        <p className="mt-2.5 font-deva text-[15px] font-medium tracking-wide text-gold-dark">{config.blessingText}</p>
      </motion.div>

      {/* Front of the envelope: the flaps fold open on their creases */}
      <div className="pointer-events-none absolute inset-0" style={{ perspective: '1100px', perspectiveOrigin: '50% 72%' }}>
        {/* gold foil lining along the V opening (pocket edge) */}
        <motion.svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          animate={opening ? { opacity: 0 } : { opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
          aria-hidden
        >
          <defs>
            <linearGradient id="foil" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#8E6B23" />
              <stop offset="0.25" stopColor="#E6C875" />
              <stop offset="0.5" stopColor="#C59B43" />
              <stop offset="0.75" stopColor="#F3DC98" />
              <stop offset="1" stopColor="#8E6B23" />
            </linearGradient>
          </defs>
          <polyline points="0,47.6 50,71.6 100,47.6" fill="none" stroke="#C59B43" strokeOpacity="0.18" strokeWidth="7" vectorEffect="non-scaling-stroke" />
          <polyline points="0,47 50,71 100,47" fill="none" stroke="url(#foil)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </motion.svg>

        <Flap
          front="polygon(0 47%, 51% 71.5%, 0 97%)"
          back="polygon(100% 47%, 49% 71.5%, 100% 97%)"
          edge="0,47.4 51,71.6 0,96.6"
          shade="linear-gradient(100deg,rgba(214,190,150,0.32) 0%,rgba(255,255,255,0.25) 70%,rgba(255,255,255,0.45) 100%)"
          shadow="drop-shadow-[3px_6px_10px_rgba(90,62,24,0.22)]"
          origin="0% 72%"
          axis="Y"
          to={-180}
          delay={0.62}
          opening={opening}
        />
        <Flap
          front="polygon(100% 47%, 49% 71.5%, 100% 97%)"
          back="polygon(0 47%, 51% 71.5%, 0 97%)"
          edge="100,47.4 49,71.6 100,96.6"
          shade="linear-gradient(260deg,rgba(214,190,150,0.32) 0%,rgba(255,255,255,0.25) 70%,rgba(255,255,255,0.45) 100%)"
          shadow="drop-shadow-[-3px_6px_10px_rgba(90,62,24,0.22)]"
          origin="100% 72%"
          axis="Y"
          to={180}
          delay={0.72}
          opening={opening}
        />
        <Flap
          front="polygon(0 100%, 0 93%, 50% 70%, 100% 93%, 100% 100%)"
          back="polygon(0 0, 0 7%, 50% 30%, 100% 7%, 100% 0)"
          edge="0,93.3 50,70.3 100,93.3"
          shade="linear-gradient(180deg,rgba(255,255,255,0.55) 0%,rgba(255,255,255,0) 35%,rgba(214,190,150,0.25) 100%)"
          shadow="drop-shadow-[0_-6px_14px_rgba(90,62,24,0.24)]"
          origin="50% 100%"
          axis="X"
          to={-180}
          delay={0.38}
          opening={opening}
        />
      </div>

      {/* Bottom florals */}
      <motion.img
        src="/art/floral.webp"
        alt=""
        className="pointer-events-none absolute -bottom-[5%] -left-[14%] w-[60%] max-w-[280px] -scale-y-100"
        animate={opening ? { opacity: 0, x: -50 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: SOFT }}
        draggable={false}
      />
      <motion.img
        src="/art/floral.webp"
        alt=""
        className="pointer-events-none absolute -bottom-[5%] -right-[14%] w-[60%] max-w-[280px] -scale-100"
        animate={opening ? { opacity: 0, x: 50 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: SOFT }}
        draggable={false}
      />

      {/* Fine gold double frame */}
      <motion.div className="pointer-events-none absolute inset-[10px] rounded-[18px] border border-gold/45" animate={opening ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: 0.4 }} aria-hidden>
        <div className="absolute inset-[4px] rounded-[14px] border border-gold/20" />
      </motion.div>

      {/* Wax seal */}
      <div className="absolute left-1/2 top-[70%] -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={opening ? { opacity: [1, 1, 0], scale: [1, 0.93, 1.2], y: [0, 2, -70], rotate: [0, 0, -10] } : { opacity: 1, scale: [1, 1.035, 1] }}
          transition={
            opening
              ? { duration: 0.7, times: [0, 0.25, 1], ease: 'easeOut' }
              : { opacity: { duration: 0.8, delay: 0.4 }, scale: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 1.2 } }
          }
          whileHover={opening ? undefined : { scale: 1.07 }}
        >
          <WaxSeal monogram={config.monogram} size={126} />
        </motion.div>
        {opening &&
          particles.map((p, i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-1/2 rounded-full"
              style={{ width: p.s, height: p.s, background: 'radial-gradient(circle,#FFF6D6,#E6C875 50%,rgba(197,155,67,0) 75%)', boxShadow: '0 0 8px rgba(230,200,117,0.9)' }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{ x: p.x, y: p.y, opacity: 0, scale: 0.3 }}
              transition={{ duration: 0.9, delay: 0.18 + p.delay, ease: SOFT }}
            />
          ))}
      </div>

      {/* Tagline stack */}
      <motion.div
        className="absolute inset-x-0 top-[calc(70%+64px)] bottom-[max(12px,env(safe-area-inset-bottom))] flex flex-col items-center justify-evenly"
        initial={{ opacity: 0, y: 10 }}
        animate={opening ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
        transition={{ duration: opening ? 0.5 : 1, delay: opening ? 0 : 0.6, ease: SOFT }}
      >
        <FloralDivider />
        <span
          className="relative overflow-hidden rounded-full bg-[linear-gradient(180deg,rgba(43,76,118,0.78),rgba(21,42,71,0.86))] px-6 py-2 font-display text-[10px] font-semibold tracked text-[#F6E7BE] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-gold-light/45 backdrop-blur-md"
          style={{ animation: 'breathe 2.8s ease-in-out infinite' }}
        >
          TAP TO OPEN
        </span>
        <p className="text-center font-serif text-[clamp(18px,5vw,21px)] italic leading-[1.15] text-gold-dark">
          {tagParts.map((t, i) => (
            <span key={i} className="block">
              {t}
              {i < tagParts.length - 1 ? ',' : ''}
            </span>
          ))}
        </p>
        <HeartArrows />
      </motion.div>
    </motion.div>
  )
}

type FlapProps = {
  front: string
  back: string
  edge: string
  shade: string
  shadow: string
  origin: string
  axis: 'X' | 'Y'
  to: number
  delay: number
  opening: boolean
}

/** A two-sided paper flap hinged on its crease: cotton stock outside, navy liner inside. */
function Flap({ front, back, edge, shade, shadow, origin, axis, to, delay, opening }: FlapProps) {
  const rot = axis === 'Y' ? 'rotateY' : 'rotateX'
  const face: CSSProperties = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }
  return (
    <motion.div
      className="absolute inset-0"
      style={{ transformOrigin: origin, transformStyle: 'preserve-3d' }}
      initial={false}
      animate={opening ? { [rot]: to, opacity: [1, 1, 0] } : { [rot]: 0, opacity: 1 }}
      transition={{ [rot]: { delay, duration: 0.85, ease: EASE }, opacity: { delay, duration: 0.85, times: [0, 0.7, 1] } }}
    >
      <div className="absolute inset-0" style={face}>
        <div className={`absolute inset-0 ${shadow}`}>
          <div className="env-paper absolute inset-0" style={{ clipPath: front, '--shade': shade } as CSSProperties} />
        </div>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <polyline points={edge} fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="absolute inset-0" style={{ ...face, transform: `${rot}(180deg)` }}>
        <div className="env-liner absolute inset-0" style={{ clipPath: back }} />
      </div>
    </motion.div>
  )
}
