import { motion } from 'motion/react'

export default function AudioToggle({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 mx-auto max-w-[430px]">
      <motion.button
        type="button"
        onClick={onToggle}
        aria-label={playing ? 'Mute music' : 'Play music'}
        aria-pressed={playing}
        className="pointer-events-auto absolute bottom-[max(18px,env(safe-area-inset-bottom))] right-4 grid h-12 w-12 place-items-center rounded-full bg-navy text-parchment shadow-[0_10px_24px_-8px_rgba(21,42,71,0.6)] ring-1 ring-gold/50"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        whileTap={{ scale: 0.92 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {playing && <span className="absolute inset-0 animate-ping rounded-full bg-gold/25 [animation-duration:2.4s]" aria-hidden />}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="relative">
          <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" fillOpacity="0.15" />
          {playing ? (
            <>
              <path d="M15.5 9a4 4 0 0 1 0 6" />
              <path d="M18 6.5a7.5 7.5 0 0 1 0 11" />
            </>
          ) : (
            <path d="M16 9.5l5 5M21 9.5l-5 5" />
          )}
        </svg>
      </motion.button>
    </div>
  )
}
