import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

function diff(target: number) {
  const ms = Math.max(0, target - Date.now())
  const s = Math.floor(ms / 1000)
  return { DAYS: Math.floor(s / 86400), HRS: Math.floor((s % 86400) / 3600), MINS: Math.floor((s % 3600) / 60), SECS: s % 60 }
}

export default function Countdown({ targetISO }: { targetISO: string }) {
  const target = new Date(targetISO).getTime()
  const [t, setT] = useState(() => diff(target))

  useEffect(() => {
    const id = window.setInterval(() => setT(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  return (
    <div
      className="grid grid-cols-4 rounded-2xl border border-gold/35 bg-[#FFFCF6]/60 py-4 shadow-[0_14px_34px_-16px_rgba(142,107,35,0.35),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md"
      role="timer"
      aria-live="off"
      aria-label={`${t.DAYS} days, ${t.HRS} hours, ${t.MINS} minutes to go`}
    >
      {(Object.keys(t) as (keyof typeof t)[]).map((k, i) => (
        <div key={k} className={`flex flex-col items-center ${i ? 'border-l border-gold/30' : ''}`}>
          <div className="relative h-[38px] overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={t[k]}
                className="block font-numeral text-[30px] leading-[38px] text-navy tabular-nums"
                initial={{ y: -14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 14, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {String(t[k]).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="mt-1 font-display text-[8.5px] font-medium tracked text-slate">{k}</span>
        </div>
      ))}
    </div>
  )
}
