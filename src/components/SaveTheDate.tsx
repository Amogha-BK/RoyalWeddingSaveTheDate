import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { InvitationConfig } from '../App'
import ScratchCard from './ScratchCard'
import Countdown from './Countdown'
import { launchConfetti } from './confetti'
import { GoldHeart, HeartDivider } from './Ornaments'
import { Petals } from './Ambient'
import Bloom from './Bloom'

const SOFT = [0.22, 1, 0.36, 1] as const

/** Renders ordinals like "20th" with a raised suffix. */
function withOrdinals(text: string): ReactNode[] {
  return text.split(/(\d+(?:st|nd|rd|th))/g).map((part, i) => {
    const m = part.match(/^(\d+)(st|nd|rd|th)$/)
    return m ? (
      <span key={i}>
        {m[1]}
        <sup className="ml-px text-[0.5em] font-medium not-italic">{m[2]}</sup>
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  })
}

function downloadICS(c: InvitationConfig) {
  const ymd = (d: string) => d.replace(/-/g, '')
  const end = new Date(`${c.calendarEndDate}T00:00:00Z`)
  end.setUTCDate(end.getUTCDate() + 1)
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Save the Date//Royal Wedding//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${ymd(c.calendarStartDate)}-${c.coupleNames.first}-${c.coupleNames.second}@savethedate`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${ymd(c.calendarStartDate)}`,
    `DTEND;VALUE=DATE:${end.toISOString().slice(0, 10).replace(/-/g, '')}`,
    `SUMMARY:${c.coupleNames.first} & ${c.coupleNames.second} — Wedding Celebrations`,
    `LOCATION:${c.venueName.replace(/,/g, '\\,')}`,
    `DESCRIPTION:Save the Date. ${c.footerNote.charAt(0)}${c.footerNote.slice(1).toLowerCase()}.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `${c.coupleNames.first}-${c.coupleNames.second}-save-the-date.ics`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function Flourish({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 28 12" className={`h-3 w-7 ${flip ? '-scale-x-100' : ''}`} aria-hidden>
      <path d="M27 6 C 20 6, 16 1, 11 3 C 7 5, 9 10, 13 8 C 15 7, 14 4, 11 5" fill="none" stroke="#C59B43" strokeWidth="1" strokeLinecap="round" />
      <circle cx="3" cy="6" r="1.4" fill="#C59B43" />
    </svg>
  )
}

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 1, ease: SOFT },
}

export default function SaveTheDate({ config }: { config: InvitationConfig }) {
  const [revealed, setRevealed] = useState(false)

  const onReveal = () => {
    setRevealed(true)
    launchConfetti()
  }

  return (
    <section className="paper relative min-h-[100svh] overflow-hidden" aria-label="Save the date">
      {/* Decorative corners — each painted in with a watercolor bloom */}
      <Bloom src="/art/floral-warm-tl.webp" origin="0% 0%" duration={2.4} className="absolute -left-[8%] -top-[2%] w-[58%] max-w-[260px]" />
      <Bloom src="/art/reflection.webp" origin="70% 60%" delay={0.3} duration={2.2} className="absolute -right-[13%] top-[1%] w-[56%] max-w-[250px] opacity-95" />
      <Bloom src="/art/chhatri.webp" origin="30% 60%" delay={0.1} duration={2.2} className="absolute -bottom-[1%] -left-[15%] w-[58%] max-w-[260px]" />
      <Bloom src="/art/floral-warm-br.webp" origin="100% 100%" delay={0.25} duration={2.4} className="absolute -bottom-[2%] -right-[8%] w-[58%] max-w-[260px]" />
      <Petals count={8} seed={7} />

      <div className="relative z-10 mx-auto flex max-w-[350px] flex-col items-center px-6 pb-[clamp(230px,34svh,290px)] pt-[clamp(210px,30svh,250px)]">
        <motion.div {...fadeUp} className="w-full">
          <ScratchCard onReveal={onReveal}>
            <p className="gold-text font-display text-[10.5px] font-semibold tracked">SAVE THE DATE</p>
            <p className="mt-2 whitespace-nowrap font-serif text-[clamp(23px,7vw,28px)] font-medium italic leading-tight text-navy">{withOrdinals(config.dateDisplay)}</p>
            <p className="mt-2 font-display text-[10.5px] tracked text-navy/70">{config.venueName}</p>
          </ScratchCard>
        </motion.div>

        <AnimatePresence initial={false}>
          {revealed && (
            <motion.div
              className="w-full overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              transition={{ height: { duration: 0.9, ease: SOFT }, opacity: { duration: 0.8, delay: 0.25 } }}
            >
              <motion.div
                className="flex flex-col items-center pt-8"
                initial={{ y: 16, scale: 0.97 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ duration: 1, ease: SOFT, delay: 0.15 }}
              >
                <p className="flex items-center gap-3 font-display text-[10px] font-medium tracked text-gold-dark">
                  <span className="h-px w-5 bg-gold/70" />
                  THE COUNTDOWN BEGINS
                  <span className="h-px w-5 bg-gold/70" />
                </p>
                <div className="mt-4 w-full">
                  <Countdown targetISO={config.countdownTargetISO} />
                </div>
                <p className="mt-6 flex items-center gap-2 text-center font-serif text-[clamp(19px,5.6vw,22px)] font-medium italic text-navy">
                  <Flourish />
                  {config.celebrationMessage}
                  <Flourish flip />
                </p>
                <button
                  type="button"
                  onClick={() => downloadICS(config)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/70 px-5 py-2 font-display text-[9.5px] font-medium tracked text-gold-dark transition-colors duration-300 hover:bg-gold/10 active:bg-gold/15"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                    <rect x="3.5" y="5" width="17" height="15" rx="2" />
                    <path d="M3.5 10h17M8 3v4M16 3v4" />
                  </svg>
                  ADD TO CALENDAR
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div layout transition={{ duration: 0.9, ease: SOFT }} className="mt-10 flex flex-col items-center text-center">
          <motion.div {...fadeUp} className="flex flex-col items-center">
            <HeartDivider width="w-16" />
            <p className="mt-4 font-serif text-[17px] text-slate">Warm Regards,</p>
            <p className="mt-1 font-serif text-[27px] font-semibold italic text-navy">{config.familySignOff}</p>
            <GoldHeart size={8} className="mt-2" />
            <p className="mt-6 font-serif text-[11px] font-medium tracked text-slate">{config.footerNote}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
