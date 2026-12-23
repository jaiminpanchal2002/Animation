import confetti from 'canvas-confetti'

const heart = confetti.shapeFromPath({
  path: 'M16 29S1 19.5 1 9.6A8.3 8.3 0 0 1 16 4.8 8.3 8.3 0 0 1 31 9.6C31 19.5 16 29 16 29Z',
})

const PINKS = ['#ff8fb8', '#e8679a', '#ffc4d6', '#f6b8c8', '#ffe2a3', '#c7b4ea']
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const base = { disableForReducedMotion: true, zIndex: 60 } as const

/** Burst of tiny hearts from a point (0..1 viewport coords). */
export function heartBurst(x = 0.5, y = 0.6, amount = 70) {
  if (reduce()) return
  confetti({ ...base, particleCount: amount, spread: 100, startVelocity: 38, origin: { x, y }, shapes: [heart], colors: PINKS, scalar: 1.4, gravity: 0.7, ticks: 220 })
  confetti({ ...base, particleCount: Math.round(amount / 2), spread: 360, startVelocity: 22, origin: { x, y }, shapes: [heart, 'circle'], colors: PINKS, scalar: 0.8, gravity: 0.5, ticks: 180 })
}

/** Paper confetti for the debate announcement. */
export function partyConfetti() {
  if (reduce()) return
  const colors = ['#ffe2a3', '#e8679a', '#c7b4ea', '#ffcfae', '#ffffff']
  confetti({ ...base, particleCount: 90, angle: 60, spread: 70, origin: { x: 0, y: 0.75 }, colors })
  confetti({ ...base, particleCount: 90, angle: 120, spread: 70, origin: { x: 1, y: 0.75 }, colors })
}

/** Heart confetti rain + tiny fireworks for the forgiveness celebration. */
export function celebrate(durationMs = 4200) {
  if (reduce()) return () => {}
  const end = Date.now() + durationMs
  let raf = 0
  let lastFirework = 0
  const loop = () => {
    const now = Date.now()
    confetti({ ...base, particleCount: 3, angle: 60, spread: 60, origin: { x: 0, y: 0.8 }, shapes: [heart], colors: PINKS, scalar: 1.3 })
    confetti({ ...base, particleCount: 3, angle: 120, spread: 60, origin: { x: 1, y: 0.8 }, shapes: [heart], colors: PINKS, scalar: 1.3 })
    if (now - lastFirework > 650) {
      lastFirework = now
      firework()
    }
    if (now < end) raf = requestAnimationFrame(loop)
  }
  heartBurst(0.5, 0.55, 140)
  raf = requestAnimationFrame(loop)
  return () => cancelAnimationFrame(raf)
}

export function firework() {
  if (reduce()) return
  const x = 0.15 + Math.random() * 0.7
  const y = 0.1 + Math.random() * 0.3
  const palettes = [
    ['#ffe2a3', '#fff1c4', '#ffffff'],
    ['#ff8fb8', '#ffc4d6', '#ffffff'],
    ['#c7b4ea', '#e8b4f0', '#ffffff'],
  ]
  confetti({
    ...base,
    particleCount: 46,
    spread: 360,
    startVelocity: 18,
    gravity: 0.35,
    decay: 0.9,
    ticks: 90,
    scalar: 0.55,
    shapes: ['circle'],
    origin: { x, y },
    colors: palettes[Math.floor(Math.random() * palettes.length)],
  })
}
