// Soft generative music-box score, synthesised live with Web Audio.
// No audio files, no network: it starts on Bittu's first tap.

type Mood = 'calm' | 'celebrate'

const A4 = 440
const hz = (midi: number) => A4 * Math.pow(2, (midi - 69) / 12)

// Chord tones as MIDI numbers (F major world)
const CALM = [
  [53, 57, 60, 65], // F
  [50, 57, 62, 65], // Dm
  [46, 53, 58, 62], // Bb
  [48, 55, 60, 64], // C
]
const PARTY = [
  [53, 57, 60, 65], // F
  [48, 55, 60, 64], // C
  [50, 57, 62, 65], // Dm
  [46, 53, 58, 62], // Bb
]
const CALM_PATTERN = [0, 2, 3, 2, 1, 3, 2, 3]
const PARTY_PATTERN = [0, 2, 3, 4, 3, 2, 4, 3]

class Music {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private bus: GainNode | null = null
  private verb: ConvolverNode | null = null
  private nextTime = 0
  private step = 0
  private mood: Mood = 'calm'
  private muted = false
  private ducked = false
  private started = false

  private init() {
    if (this.ctx) return
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)

    const bus = ctx.createGain()
    bus.gain.value = 0.9
    bus.connect(master)

    // generated hall reverb
    const verb = ctx.createConvolver()
    const len = ctx.sampleRate * 2.6
    const ir = ctx.createBuffer(2, len, ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c)
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3)
    }
    verb.buffer = ir
    const wet = ctx.createGain()
    wet.gain.value = 0.35
    verb.connect(wet)
    wet.connect(master)

    this.ctx = ctx
    this.master = master
    this.bus = bus
    this.verb = verb
  }

  private targetGain() {
    return this.muted || this.ducked ? 0 : 0.55
  }

  private applyGain(seconds = 0.6) {
    if (!this.ctx || !this.master) return
    const t = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(t)
    this.master.gain.setValueAtTime(this.master.gain.value, t)
    this.master.gain.linearRampToValueAtTime(this.targetGain(), t + seconds)
  }

  /** Call from a user gesture. */
  start() {
    this.init()
    if (!this.ctx) return
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    if (!this.started) {
      this.started = true
      this.nextTime = this.ctx.currentTime + 0.1
      window.setInterval(() => this.schedule(), 90)
    }
    this.applyGain(1.6)
  }

  setMuted(m: boolean) {
    this.muted = m
    this.applyGain(0.4)
  }

  /** Quietly step aside (used while the movie plays). */
  duck(on: boolean) {
    this.ducked = on
    this.applyGain(on ? 0.35 : 1.2)
  }

  setMood(m: Mood) {
    this.mood = m
  }

  private note(freq: number, at: number, dur: number, vol: number, bright = false) {
    const ctx = this.ctx!
    const out = ctx.createGain()
    out.gain.setValueAtTime(0, at)
    out.gain.linearRampToValueAtTime(vol, at + 0.008)
    out.gain.exponentialRampToValueAtTime(0.0001, at + dur)
    out.connect(this.bus!)
    out.connect(this.verb!)

    const o1 = ctx.createOscillator()
    o1.type = 'sine'
    o1.frequency.value = freq
    o1.connect(out)
    // music-box tine overtone
    const o2 = ctx.createOscillator()
    const g2 = ctx.createGain()
    o2.type = 'sine'
    o2.frequency.value = freq * (bright ? 3 : 4)
    g2.gain.value = bright ? 0.18 : 0.08
    o2.connect(g2)
    g2.connect(out)

    o1.start(at)
    o2.start(at)
    o1.stop(at + dur + 0.05)
    o2.stop(at + dur + 0.05)
  }

  private pad(freq: number, at: number, dur: number, vol: number) {
    const ctx = this.ctx!
    const g = ctx.createGain()
    g.gain.setValueAtTime(0, at)
    g.gain.linearRampToValueAtTime(vol, at + dur * 0.35)
    g.gain.linearRampToValueAtTime(0, at + dur)
    const f = ctx.createBiquadFilter()
    f.type = 'lowpass'
    f.frequency.value = 900
    const o = ctx.createOscillator()
    o.type = 'triangle'
    o.frequency.value = freq
    o.connect(f)
    f.connect(g)
    g.connect(this.bus!)
    g.connect(this.verb!)
    o.start(at)
    o.stop(at + dur + 0.05)
  }

  private schedule() {
    const ctx = this.ctx
    if (!ctx) return
    while (this.nextTime < ctx.currentTime + 0.4) {
      const party = this.mood === 'celebrate'
      const bpm = party ? 116 : 78
      const eighth = 60 / bpm / 2
      const prog = party ? PARTY : CALM
      const pattern = party ? PARTY_PATTERN : CALM_PATTERN
      const bar = Math.floor(this.step / 8)
      const chord = prog[Math.floor(bar / (party ? 1 : 2)) % prog.length]
      const idx = pattern[this.step % 8]
      const midi = idx < 4 ? chord[idx] + 12 : chord[1] + 24

      // skip a few notes in calm mode so it breathes
      const rest = !party && this.step % 16 === 15
      if (!rest) this.note(hz(midi), this.nextTime, party ? 0.9 : 1.6, party ? 0.11 : 0.09, party)
      if (party && this.step % 4 === 2) this.note(hz(chord[3] + 24), this.nextTime, 0.5, 0.05, true)
      if (this.step % 8 === 0) this.pad(hz(chord[0] - 12), this.nextTime, eighth * 8 * (party ? 1 : 1.9), 0.07)

      this.nextTime += eighth
      this.step++
    }
  }

  /** Little sparkle for heart bursts and button presses. */
  chime(high = false) {
    if (!this.ctx || this.muted) return
    const t = this.ctx.currentTime
    const base = high ? 84 : 77
    ;[0, 4, 7, 12].forEach((s, i) => this.note(hz(base + s), t + i * 0.055, 0.9, 0.07, true))
  }

  pop() {
    if (!this.ctx || this.muted) return
    const ctx = this.ctx
    const t = ctx.currentTime
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(520, t)
    o.frequency.exponentialRampToValueAtTime(1300, t + 0.08)
    g.gain.setValueAtTime(0.12, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14)
    o.connect(g)
    g.connect(this.master!)
    o.start(t)
    o.stop(t + 0.16)
  }
}

export const music = new Music()
