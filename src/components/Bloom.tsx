import { motion } from 'motion/react'
import type { CSSProperties } from 'react'

type Props = {
  src: string
  /** Where the watercolor wash starts spreading from, e.g. '0% 0%' or '50% 100%'. */
  origin: string
  className?: string
  style?: CSSProperties
  delay?: number
  duration?: number
  /** Controlled mode: reveal when true. Omit to reveal when scrolled into view. */
  play?: boolean
  alt?: string
}

/**
 * Reveals artwork with a soft, feathered radial mask that grows from an origin,
 * like watercolor bleeding across paper, with a gentle settle-in scale.
 */
export default function Bloom({ src, origin, className = '', style, delay = 0, duration = 2, play, alt = '' }: Props) {
  const mask = `radial-gradient(circle at ${origin}, #000 calc(var(--r) - 28%), transparent var(--r))`
  const hidden = { '--r': '0%', opacity: 0, scale: 1.06, filter: 'blur(6px)' }
  const shown = { '--r': '170%', opacity: 1, scale: 1, filter: 'blur(0px)' }
  const transition = {
    delay,
    duration,
    ease: [0.25, 0.8, 0.3, 1] as const,
    opacity: { delay, duration: duration * 0.5 },
    filter: { delay, duration: duration * 0.7 },
  }
  const control = play === undefined ? { whileInView: shown, viewport: { once: true, margin: '-8% 0px' } } : { animate: play ? shown : hidden }

  return (
    <motion.img
      src={src}
      alt={alt}
      draggable={false}
      className={`pointer-events-none select-none ${className}`}
      style={{ ...style, maskImage: mask, WebkitMaskImage: mask, transformOrigin: origin } as CSSProperties}
      initial={hidden}
      transition={transition}
      {...control}
    />
  )
}
