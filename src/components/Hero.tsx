import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import type { InvitationConfig } from '../App'
import { Birds, GoldDust, Petals } from './Ambient'
import { HeartDivider } from './Ornaments'

const SOFT = [0.22, 1, 0.36, 1] as const

export default function Hero({ config, revealed }: { config: InvitationConfig; revealed: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const skyY = useTransform(scrollYProgress, [0, 1], ['0%', '42%'])
  const palaceY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '55%'])
  const archY = useTransform(scrollYProgress, [0, 1], ['0%', '-5%'])
  const balconyY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const cueOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])

  const show = (delay: number) => ({
    initial: { opacity: 0, y: 14, filter: 'blur(6px)' },
    animate: revealed ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {},
    transition: { duration: 1.2, delay, ease: SOFT },
  })

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#F4DCC0]" aria-label="Wedding announcement">
      {/* Palace panorama (mid layer) */}
      <motion.div className="absolute inset-x-0 -top-[2%] h-[104%]" style={{ y: palaceY }}>
        <img src="/art/palace.webp" alt="Udaipur City Palace beside Lake Pichola" className="h-full w-full object-cover object-[50%_58%]" draggable={false} />
      </motion.div>

      {/* Sky atmosphere (slowest layer) */}
      <motion.div className="pointer-events-none absolute inset-x-0 top-0 h-[50%]" style={{ y: skyY }} aria-hidden>
        <div className="absolute left-[8%] top-[18%] h-24 w-56 rounded-full bg-white/40 blur-2xl" />
        <div className="absolute right-[4%] top-[34%] h-20 w-48 rounded-full bg-white/35 blur-2xl" />
        <div className="absolute inset-x-[10%] top-[20%] h-40 rounded-full bg-[radial-gradient(closest-side,rgba(255,250,240,0.85),rgba(255,250,240,0))]" />
        <Birds />
        <GoldDust count={12} seed={4} />
      </motion.div>

      {/* Couple names */}
      <motion.div className="absolute inset-x-0 top-[17%] z-20 flex flex-col items-center px-[15%] text-center" style={{ y: titleY }}>
        <motion.h1 {...show(0.25)} className="whitespace-nowrap font-serif text-[clamp(32px,10vw,44px)] font-medium italic leading-none tracking-[0.01em] text-navy drop-shadow-[0_1px_8px_rgba(255,250,240,0.9)]">
          {config.coupleNames.first}
          <span className="gold-text mx-[0.28em] font-semibold">&amp;</span>
          {config.coupleNames.second}
        </motion.h1>
        <motion.div {...show(0.5)} className="mt-4 flex flex-col items-center gap-2">
          <HeartDivider width="w-16" />
          <p className="font-display text-[11px] font-medium tracked text-navy/80">{config.subtitle}</p>
          <HeartDivider width="w-16" />
        </motion.div>
      </motion.div>

      <Petals count={9} seed={2} className="z-20" />

      {/* Arch (foreground) */}
      <motion.img
        src="/art/arch.webp"
        alt=""
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[104%] w-full object-fill"
        style={{ y: archY }}
        draggable={false}
      />

      {/* Balcony + floor (closest layer) */}
      <motion.div className="pointer-events-none absolute inset-x-0 bottom-[44px] z-20" style={{ y: balconyY }}>
        <div className="absolute inset-x-0 top-[76%] h-[420px] bg-[linear-gradient(180deg,#EADBC2_0%,#F3E7D3_30%,#FAF4EA_100%)]" />
        <img src="/art/balcony.webp" alt="Carved balcony with a monkey holding a pink parasol" className="relative w-full" draggable={false} />
      </motion.div>

      {/* Scroll cue */}
      <motion.div className="absolute inset-x-0 bottom-3 z-30 flex flex-col items-center gap-1 text-gold-dark" style={{ opacity: cueOpacity }} aria-hidden>
        <span className="font-display text-[9px] tracked">SCROLL</span>
        <svg width="14" height="14" viewBox="0 0 24 24" style={{ animation: 'cue 2.2s ease-in-out infinite' }}>
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  )
}
