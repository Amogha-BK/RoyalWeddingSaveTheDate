/* ==========================================================================
   INVITATION CONFIG — edit these values to customise for any couple.
   ========================================================================== */
export const CONFIG = {
  coupleNames: { first: 'Shreya', second: 'Shubham' },
  monogram: 'S | S',
  blessingText: '|| श्री गणेशाय नमः ||',
  envelopeTagline: 'The Start of forever, Wrapped in love.',
  subtitle: 'ARE GETTING MARRIED',
  dateDisplay: '20th – 22nd February 2027',
  countdownTargetISO: '2027-02-20T10:00:00+05:30',
  venueName: 'TAJ LALIT BAGH, UDAIPUR',
  celebrationMessage: "We can't wait to celebrate with you",
  familySignOff: 'Agrawal Family',
  footerNote: 'FORMAL INVITATION TO FOLLOW',
  // Used by the "Add to Calendar" .ics download (inclusive dates)
  calendarStartDate: '2027-02-20',
  calendarEndDate: '2027-02-22',
}
export type InvitationConfig = typeof CONFIG
/* ======================================================================== */

import { useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Envelope from './components/Envelope'
import Hero from './components/Hero'
import SaveTheDate from './components/SaveTheDate'
import AudioToggle from './components/AudioToggle'
import { useAmbientAudio } from './hooks/useAmbientAudio'

export default function App() {
  const audio = useAmbientAudio()
  const [opened, setOpened] = useState(false)
  const [entering, setEntering] = useState(false)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    document.title = `${CONFIG.coupleNames.first} & ${CONFIG.coupleNames.second} — Save the Date`
  }, [])

  return (
    <div className="paper relative mx-auto min-h-screen w-full max-w-[430px] overflow-x-hidden shadow-2xl shadow-[#5a3f10]/25">
      <main aria-hidden={!opened}>
        <Hero config={CONFIG} revealed={entering} />
        <SaveTheDate config={CONFIG} />
      </main>

      <AnimatePresence>{!opened && <Envelope config={CONFIG} onOpenStart={audio.start} onRevealStart={() => setEntering(true)} onOpened={() => setOpened(true)} />}</AnimatePresence>
      {opened && <AudioToggle playing={audio.playing} onToggle={audio.toggle} />}
    </div>
  )
}
