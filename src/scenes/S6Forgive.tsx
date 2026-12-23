import { AnimatePresence, motion } from 'motion/react'
import { useLayoutEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react'
import { Arch, Heart, JINU, Scene } from '../components/ui'
import { music } from '../lib/music'

export type Answer = 'yes' | 'time' | 'nope'

const QUIPS = ['Areyyy, itna gussa? 🥺', 'Hawww! Ek chance toh do!', 'Chocolate bhi chalegi? 🍫', 'Okay okay, Jinu officially sorry!']
const MAX_DODGES = QUIPS.length

export default function S6Forgive({ answer }: { answer: (a: Answer) => void }) {
  const arena = useRef<HTMLDivElement>(null)
  const yes = useRef<HTMLButtonElement>(null)
  const nope = useRef<HTMLButtonElement>(null)
  const slot = useRef<HTMLSpanElement>(null)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const [tries, setTries] = useState(0)
  const lastDodge = useRef(0)

  // place NOPE in its natural slot beside YES
  useLayoutEffect(() => {
    const place = () => {
      const a = arena.current
      const s = slot.current
      if (!a || !s) return
      const ar = a.getBoundingClientRect()
      const sr = s.getBoundingClientRect()
      setPos((p) => (p && tries > 0 ? clampInto(p) : { x: sr.left - ar.left, y: sr.top - ar.top }))
    }
    const clampInto = (p: { x: number; y: number }) => {
      const ar = arena.current!.getBoundingClientRect()
      const nr = nope.current!.getBoundingClientRect()
      return { x: Math.min(Math.max(0, p.x), ar.width - nr.width), y: Math.min(Math.max(0, p.y), ar.height - nr.height) }
    }
    place()
    const settle = window.setTimeout(place, 1100)
    window.addEventListener('resize', place)
    return () => {
      clearTimeout(settle)
      window.removeEventListener('resize', place)
    }
  }, [tries])

  const dodge = (px?: number, py?: number) => {
    const now = performance.now()
    if (now - lastDodge.current < 380 || tries >= MAX_DODGES) return
    lastDodge.current = now
    const a = arena.current!.getBoundingClientRect()
    const n = nope.current!.getBoundingClientRect()
    const y = yes.current!.getBoundingClientRect()
    const pad = 14
    const yesBox = { l: y.left - a.left - pad, t: y.top - a.top - pad, r: y.right - a.left + pad, b: y.bottom - a.top + pad }
    const cur = { x: n.left - a.left, y: n.top - a.top }
    const ptr = px != null && py != null ? { x: px - a.left, y: py - a.top } : { x: cur.x + n.width / 2, y: cur.y + n.height / 2 }

    let best = cur
    let bestScore = -1
    for (let k = 0; k < 40; k++) {
      const x = Math.random() * Math.max(0, a.width - n.width)
      const yy = Math.random() * Math.max(0, a.height - n.height)
      const overlaps = x < yesBox.r && x + n.width > yesBox.l && yy < yesBox.b && yy + n.height > yesBox.t
      if (overlaps) continue
      const d = Math.hypot(x + n.width / 2 - ptr.x, yy + n.height / 2 - ptr.y)
      if (d > bestScore) {
        bestScore = d
        best = { x, y: yy }
      }
      if (d > 180) break
    }
    setPos(best)
    setTries((t) => t + 1)
    music.pop()
  }

  const onArenaMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || tries >= MAX_DODGES || !nope.current) return
    const r = nope.current.getBoundingClientRect()
    const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
    if (d < Math.max(r.width, r.height) * 0.85) dodge(e.clientX, e.clientY)
  }

  return (
    <Scene label="The forgiveness question">
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        <div className="relative">
          {/* halo of hearts around hopeful Jinu */}
          {Array.from({ length: 8 }, (_, i) => {
            const ang = (i / 8) * Math.PI * 2
            return (
              <motion.div
                key={i}
                aria-hidden
                className="absolute top-1/2 left-1/2"
                style={{ x: Math.cos(ang) * 105 - 10, y: Math.sin(ang) * 120 - 10 }}
                animate={{ y: [Math.sin(ang) * 120 - 10, Math.sin(ang) * 120 - 22, Math.sin(ang) * 120 - 10], scale: [0.9, 1.15, 0.9] }}
                transition={{ duration: 2 + (i % 3) * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }}
              >
                <Heart className="h-5 w-5" fill={i % 2 ? '#ffc4d6' : '#e8679a'} />
              </motion.div>
            )
          })}
          <Arch
            src={JINU}
            alt="Jinu, looking hopeful"
            glow
            className="w-[38vw] max-w-[190px]"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, rotate: [-2, 2, -2] }}
            transition={{ scale: { type: 'spring', stiffness: 160, damping: 12 }, rotate: { duration: 3, repeat: Infinity, ease: 'easeInOut' } }}
          />
          <AnimatePresence mode="wait">
            {tries > 0 && (
              <motion.p
                key={tries}
                role="status"
                className="absolute -top-4 left-[70%] z-10 w-max max-w-[60vw] rounded-2xl rounded-bl-sm bg-cream px-4 py-2 text-left font-hand text-lg leading-snug font-bold text-ink shadow-lg sm:left-[85%] sm:max-w-[16rem]"
                initial={{ scale: 0, opacity: 0, rotate: -10 }}
                animate={{ scale: 1, opacity: 1, rotate: -3 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 16 }}
              >
                {QUIPS[tries - 1]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <motion.h2 className="mt-8 font-hand text-3xl text-blush sm:text-4xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          Toh Bittu ji...
        </motion.h2>
        <motion.p className="text-glow mt-1 max-w-[20ch] text-3xl leading-tight font-extrabold text-cream sm:text-5xl" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
          Will you forgive your mastikhor Jinu? 🥺
        </motion.p>

        {/* the playground for NOPE */}
        <div ref={arena} onPointerMove={onArenaMove} className="relative mt-6 h-56 w-full sm:h-52">
          <div className="flex h-full items-center justify-center gap-4 sm:gap-6">
            <motion.button
              ref={yes}
              type="button"
              onClick={() => answer('yes')}
              className="glow-btn relative z-10 cursor-pointer rounded-full px-8 py-4 text-xl font-extrabold sm:px-10 sm:text-2xl"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 1.6 }}
            >
              YES, JINU! 💗
            </motion.button>
            {/* invisible twin that reserves NOPE's starting spot */}
            <span ref={slot} aria-hidden className="invisible rounded-full px-6 py-3 text-lg font-bold">
              NOPE! 😤
            </span>
          </div>

          <motion.button
            ref={nope}
            type="button"
            onPointerDown={(e) => {
              if (e.pointerType !== 'mouse' && tries < MAX_DODGES) {
                e.preventDefault()
                dodge(e.clientX, e.clientY)
              }
            }}
            onClick={() => {
              // the click that trails a touch-dodge must not count as a choice
              if (performance.now() - lastDodge.current < 600) return
              if (tries < MAX_DODGES) dodge()
              else answer('nope')
            }}
            className="soft-btn absolute top-0 left-0 cursor-pointer rounded-full px-6 py-3 text-lg font-bold whitespace-nowrap"
            style={{ visibility: pos ? 'visible' : 'hidden' }}
            initial={false}
            animate={pos ? { x: pos.x, y: pos.y, rotate: tries % 2 ? 8 : -6 } : undefined}
            transition={{ type: 'spring', stiffness: 380, damping: 20 }}
          >
            NOPE! 😤
          </motion.button>
        </div>

        <motion.button
          type="button"
          onClick={() => answer('time')}
          className="mt-2 cursor-pointer rounded-full px-4 py-2 text-base text-cream/75 underline decoration-cream/40 underline-offset-4 hover:text-cream"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
        >
          I need some time
        </motion.button>
      </div>
    </Scene>
  )
}
