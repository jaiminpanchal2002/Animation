import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Arch, Button, JINU, Scene } from '../components/ui'
import { partyConfetti } from '../lib/fx'
import { music } from '../lib/music'

const COMMENTARY = [
  'Round 1: Canteen samosa quality...',
  'Round 2: Annual function ka dance...',
  'Round 3: Strictest teacher award...',
  'Round 4: Best bunk spot...',
  'Tie-breaker: Uniform colour?!',
]

type Phase = 'battle' | 'stop' | 'announce'

export default function S4Debate({ next }: { next: () => void }) {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('battle')
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)
  const [round, setRound] = useState(0)

  // scores race each other
  useEffect(() => {
    if (phase !== 'battle') return
    const start = performance.now()
    let raf = 0
    const loop = (now: number) => {
      const s = (now - start) / 1000
      // neck-and-neck, accelerating
      setA(Math.floor(s ** 2.1 * 22 + Math.sin(s * 3) * 8 + 10))
      setB(Math.floor(s ** 2.1 * 22 + Math.cos(s * 2.6) * 8 + 10))
      setRound(Math.min(COMMENTARY.length - 1, Math.floor(s / 1.05)))
      if (s < 5.4) raf = requestAnimationFrame(loop)
      else setPhase('stop')
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [phase])

  useEffect(() => {
    if (phase !== 'stop') return
    music.pop()
    const id = window.setTimeout(() => {
      setPhase('announce')
      music.chime(true)
      partyConfetti()
    }, 2000)
    return () => clearTimeout(id)
  }, [phase])

  return (
    <Scene label="Official school debate results">
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
        <AnimatePresence mode="wait">
          {phase !== 'announce' ? (
            <motion.div
              key="board"
              className="w-full"
              exit={{ rotateX: 90, opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{ transformPerspective: 900 }}
            >
              <p className="font-hand text-xl text-blush sm:text-2xl">The great school debate, live</p>
              <div className="relative mt-4 overflow-hidden rounded-[1.75rem] bg-ink/80 p-1.5 shadow-[0_30px_70px_-30px_rgba(0,0,0,.9)] ring-1 ring-gold/50 backdrop-blur">
                <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-1.5">
                  {[
                    { name: "Jinu's School", score: a, color: '#c7b4ea' },
                    null,
                    { name: "Bittu's School", score: b, color: '#ff8fb8' },
                  ].map((side, k) =>
                    side ? (
                      <div key={k} className="rounded-[1.35rem] bg-black/35 px-3 py-5 sm:px-6 sm:py-8">
                        <p className="text-sm font-bold sm:text-lg" style={{ color: side.color }}>
                          {side.name}
                        </p>
                        <motion.p
                          key={Math.floor(side.score / 25)}
                          initial={reduce ? false : { scale: 1.25 }}
                          animate={{ scale: 1 }}
                          className="mt-1 text-5xl font-extrabold tabular-nums text-cream sm:text-7xl"
                        >
                          {side.score}
                        </motion.p>
                      </div>
                    ) : (
                      <div key={k} className="flex items-center px-1 text-2xl font-extrabold text-gold sm:text-4xl">
                        vs
                      </div>
                    ),
                  )}
                </div>
                <div className="mt-1.5 rounded-[1.2rem] bg-black/30 px-4 py-3 text-sm text-cream/85 sm:text-base" aria-live="polite">
                  {COMMENTARY[round]}
                </div>

                {/* STOP stamp */}
                <AnimatePresence>
                  {phase === 'stop' && (
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center bg-ink/60 backdrop-blur-[2px]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <motion.span
                        className="rounded-2xl border-4 border-rose px-5 py-2 text-3xl font-extrabold text-rose sm:text-5xl"
                        initial={{ scale: 3, rotate: -30, opacity: 0 }}
                        animate={{ scale: 1, rotate: -10, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 14, delay: 0.5 }}
                      >
                        CANCELLED!
                      </motion.span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div key="announce" className="w-full" initial={{ rotateX: -90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ duration: 0.6 }} style={{ transformPerspective: 900 }}>
              <motion.p className="text-3xl font-extrabold text-gold sm:text-5xl" animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 1.4, repeat: Infinity }}>
                OFFICIAL ANNOUNCEMENT 📢
              </motion.p>
              <div className="mx-auto mt-6 max-w-xl space-y-2 text-xl text-cream sm:text-2xl">
                {['School comparison has been permanently cancelled.', 'Both schools are special.'].map((l, k) => (
                  <motion.p key={l} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + k * 0.7 }}>
                    {l}
                  </motion.p>
                ))}
                <motion.p className="pt-2 text-2xl font-extrabold text-blush sm:text-3xl" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2, type: 'spring' }}>
                  But Bittu ki smile is the real winner! 🏆
                </motion.p>
              </div>

              {/* trophy */}
              <motion.figure
                className="mx-auto mt-6 flex w-full max-w-md items-center gap-4 rounded-[2rem] bg-cream/95 p-3 pr-5 text-left text-ink shadow-[0_24px_60px_-24px_rgba(0,0,0,.8)]"
                initial={{ opacity: 0, y: 40, rotate: -4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 2.8, type: 'spring', stiffness: 140, damping: 13 }}
              >
                <motion.img
                  src="/media/trophy.webp"
                  alt="A golden trophy"
                  className="h-24 w-28 shrink-0 rounded-[1.4rem] object-cover sm:h-28 sm:w-32"
                  animate={reduce ? {} : { rotate: [-4, 4, -4], y: [0, -4, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                />
                <figcaption>
                  <span className="block text-sm font-bold text-rose-deep">Awarded to Bittu</span>
                  <span className="block font-hand text-lg leading-snug sm:text-xl">The undefeated champion of Jinu's silly arguments.</span>
                </figcaption>
              </motion.figure>

              <motion.div className="mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6 }}>
                <Button onClick={next}>Okay, debate khatam! 😂</Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Jinu storms in to cancel */}
      <AnimatePresence>
        {phase === 'stop' && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed bottom-0 left-1/2 z-30 w-[46vw] max-w-[260px] -translate-x-1/2"
            initial={{ y: '110%', rotate: -10 }}
            animate={{ y: '18%', rotate: [-10, 8, -6, 0] }}
            exit={{ y: '120%', rotate: 10 }}
            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
          >
            <Arch src={JINU} alt="" glow />
            <motion.span
              className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-2xl bg-cream px-4 py-1.5 font-hand text-xl font-bold whitespace-nowrap text-ink shadow-lg"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
            >
              Ruko ruko! ✋
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </Scene>
  )
}
