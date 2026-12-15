import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Generative ambient instrumental built on the Web Audio API:
 * a warm drone (Sa–Pa, tanpura-like) plus soft bell chimes on a
 * Raag Yaman–flavoured scale, through a synthetic reverb.
 * Must be started from a user gesture to satisfy autoplay policies.
 */
const SCALE = [293.66, 329.63, 369.99, 415.3, 440, 493.88, 554.37, 587.33, 659.25, 739.99]

function makeImpulse(ctx: AudioContext, seconds = 4.5, decay = 3) {
  const rate = ctx.sampleRate
  const len = rate * seconds
  const buf = ctx.createBuffer(2, len, rate)
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c)
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay)
  }
  return buf
}

export function useAmbientAudio() {
  const ctxRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const timerRef = useRef<number | null>(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)

  const chime = useCallback((ctx: AudioContext, out: AudioNode) => {
    const t = ctx.currentTime + 0.05
    const f = SCALE[Math.floor(Math.random() * SCALE.length)]
    const g = ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(0.11, t + 0.015)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2)
    g.connect(out)
    // bell partials
    ;[1, 2.01, 3.02].forEach((m, i) => {
      const o = ctx.createOscillator()
      const pg = ctx.createGain()
      o.type = 'sine'
      o.frequency.value = f * m
      pg.gain.value = [1, 0.28, 0.1][i]
      o.connect(pg).connect(g)
      o.start(t)
      o.stop(t + 3.4)
    })
  }, [])

  const start = useCallback(() => {
    if (ctxRef.current) return
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AC) return
    const ctx = new AC()
    ctxRef.current = ctx

    const master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)
    masterRef.current = master

    const reverb = ctx.createConvolver()
    reverb.buffer = makeImpulse(ctx)
    const wet = ctx.createGain()
    wet.gain.value = 0.55
    reverb.connect(wet).connect(master)
    const dry = ctx.createGain()
    dry.gain.value = 0.6
    dry.connect(master)
    const bus = ctx.createGain()
    bus.connect(dry)
    bus.connect(reverb)

    // drone: D (Sa) + A (Pa), detuned pairs, gently breathing
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 900
    const droneGain = ctx.createGain()
    droneGain.gain.value = 0.05
    lp.connect(droneGain).connect(bus)
    ;[146.83, 147.3, 220, 219.6, 73.42].forEach((f, i) => {
      const o = ctx.createOscillator()
      o.type = i === 4 ? 'sine' : 'triangle'
      o.frequency.value = f
      o.connect(lp)
      o.start()
    })
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.value = 0.08
    lfoGain.gain.value = 0.02
    lfo.connect(lfoGain).connect(droneGain.gain)
    lfo.start()

    const schedule = () => {
      // skip while suspended, otherwise notes pile up and burst on resume
      if (ctx.state === 'running') {
        chime(ctx, bus)
        if (Math.random() > 0.55) setTimeout(() => ctx.state === 'running' && chime(ctx, bus), 380)
      }
      timerRef.current = window.setTimeout(schedule, 1400 + Math.random() * 2200)
    }
    schedule()

    ctx.resume()
    master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 2.5)
    setStarted(true)
    setPlaying(true)
  }, [chime])

  const toggle = useCallback(() => {
    const ctx = ctxRef.current
    const master = masterRef.current
    if (!ctx || !master) {
      start()
      return
    }
    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(master.gain.value, now)
    if (playing) {
      master.gain.linearRampToValueAtTime(0, now + 0.4)
      window.setTimeout(() => ctx.suspend(), 450)
      setPlaying(false)
    } else {
      ctx.resume()
      master.gain.linearRampToValueAtTime(0.9, now + 0.8)
      setPlaying(true)
    }
  }, [playing, start])

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      ctxRef.current?.close()
    },
    [],
  )

  return { start, toggle, started, playing }
}
