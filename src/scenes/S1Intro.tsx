import { AnimatePresence, motion } from 'motion/react'
import { useState, type MouseEvent } from 'react'
import { Arch, Button, JINU, Scene, Typewriter } from '../components/ui'
import { heartBurst } from '../lib/fx'
import { music } from '../lib/music'

const LINES = ['Heyyy Bittu! 👀', 'Listen naaa...', 'Jinu wants to say something to you!', 'Bas 2 minute chahiye tumhare... Promise!']

export default function S1Intro({ next }: { next: () => void }) {
  const [shown, setShown] = useState(1)
  const [leaving, setLeaving] = useState(false)
  const done = shown > LINES.length

  const go = (e: MouseEvent<HTMLButtonElement>) => {
    if (leaving) return
    setLeaving(true)
    music.start()
    music.chime()
    const r = e.currentTarget.getBoundingClientRect()
    heartBurst((r.left + r.width / 2) / window.innerWidth, (r.top + r.height / 2) / window.innerHeight, 90)
    window.setTimeout(next, 1100)
  }

  return (
    <Scene label="A secret surprise">
      {/* Jinu nervously peeking in from the right edge */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed -right-[16vw] bottom-[6vh] z-0 w-[44vw] max-w-[300px] sm:-right-10 sm:top-1/2 sm:bottom-auto sm:w-[26vw] sm:max-w-[340px] sm:-translate-y-1/2"
        initial={{ x: '110%', rotate: 12 }}
        animate={{ x: ['110%', '55%', '70%', '42%', '48%', '0%'], rotate: [12, -4, 6, -8, -3, -9] }}
        transition={{ duration: 3.2, times: [0, 0.25, 0.38, 0.6, 0.72, 1], ease: 'easeInOut', delay: 0.6 }}
      >
        <motion.div animate={{ y: [0, -10, 0], rotate: [0, 1.5, 0] }} transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 4 }}>
          <Arch src={JINU} alt="" glow />
        </motion.div>
        <motion.div
          className="absolute -top-6 left-2 rounded-2xl bg-cream px-3 py-1 font-hand text-lg font-bold text-ink shadow-lg sm:-left-6 sm:top-6"
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: -8 }}
          transition={{ delay: 3.8, type: 'spring', stiffness: 300, damping: 12 }}
        >
          psst...
        </motion.div>
      </motion.div>

      <div className="relative z-10 w-full max-w-2xl self-start sm:self-center sm:pr-[22vw] lg:pr-0">
        <div className="space-y-3 sm:space-y-4" aria-live="polite">
          {LINES.slice(0, shown).map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={
                i === 0
                  ? 'text-glow text-5xl leading-[1.05] font-extrabold text-cream sm:text-7xl'
                  : i === 1
                    ? 'font-hand text-3xl text-blush sm:text-5xl'
                    : 'max-w-[22ch] text-2xl leading-snug font-semibold text-cream/90 sm:max-w-none sm:text-3xl'
              }
            >
              <Typewriter text={line} speed={i === 0 ? 70 : 45} delay={i === 0 ? 900 : 200} onDone={() => setShown((s) => Math.max(s, i + 2))} />
            </motion.p>
          ))}
        </div>

        <div className="mt-10 h-20">
          <AnimatePresence>
            {done && (
              <motion.div initial={{ opacity: 0, y: 20, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 14 }}>
                <Button onClick={go} disabled={leaving} autoFocus>
                  Okay Jinu, bolo! 💗
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Scene>
  )
}
