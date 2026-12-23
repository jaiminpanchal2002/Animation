import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Arch, BITTU, Button, Heart, JINU, Scene } from '../components/ui'
import { celebrate, heartBurst } from '../lib/fx'
import { music } from '../lib/music'
import type { Answer } from './S6Forgive'

function Flower({ className = '', color = '#f6b8c8', delay = 0 }: { className?: string; color?: string; delay?: number }) {
  return (
    <motion.svg
      aria-hidden
      viewBox="-50 -50 100 100"
      className={`pointer-events-none fixed ${className}`}
      initial={{ scale: 0, rotate: -90, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, opacity: 0.95 }}
      transition={{ delay, type: 'spring', stiffness: 70, damping: 11 }}
    >
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} cx="0" cy="-22" rx="14" ry="24" fill={color} opacity=".9" transform={`rotate(${i * 60})`} />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={`i${i}`} cx="0" cy="-14" rx="7" ry="14" fill="#fff" opacity=".35" transform={`rotate(${i * 60 + 30})`} />
      ))}
      <circle r="10" fill="#ffe2a3" />
      <circle r="5" fill="#e0b252" />
    </motion.svg>
  )
}

function GoldenHeart({ className = '' }: { className?: string }) {
  return (
    <motion.div
      aria-hidden
      className={className}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 1.25, 1], opacity: 1 }}
      transition={{ duration: 1.1, delay: 1.2 }}
    >
      <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }} style={{ filter: 'drop-shadow(0 0 18px rgba(255,214,140,.95)) drop-shadow(0 0 40px rgba(255,180,120,.6))' }}>
        <svg viewBox="0 0 32 30" className="h-full w-full">
          <defs>
            <linearGradient id="gh" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff1c4" />
              <stop offset=".45" stopColor="#e0b252" />
              <stop offset="1" stopColor="#a8761f" />
            </linearGradient>
          </defs>
          <path d="M16 29S1 19.5 1 9.6A8.3 8.3 0 0 1 16 4.8 8.3 8.3 0 0 1 31 9.6C31 19.5 16 29 16 29Z" fill="url(#gh)" />
          <path d="M7 7.5c2-1.6 4.5-1.4 6 .4" stroke="#fff" strokeOpacity=".7" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </svg>
      </motion.div>
    </motion.div>
  )
}

function Gentle({ answer, next, retry }: { answer: Answer; next: () => void; retry: () => void }) {
  const nope = answer === 'nope'
  return (
    <Scene label={nope ? 'Gussa is allowed' : 'Take your time'}>
      <div className="relative z-10 flex max-w-xl flex-col items-center text-center">
        <Arch src={JINU} alt="Jinu" glow className="w-[36vw] max-w-[180px]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} />
        <motion.p className="mt-8 font-hand text-2xl leading-relaxed text-cream sm:text-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }}>
          {nope
            ? 'Theek hai, NOPE accepted. 😤 Gussa bhi tumhara haq hai. Jinu yahin hai, chocolate ke saath, jab bhi mann kare.'
            : "That's okay, Bittu. Take your time. I just wanted you to know that I'm genuinely sorry. 💗"}
        </motion.p>
        <motion.div className="mt-8 flex flex-wrap justify-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
          <Button variant="soft" onClick={next}>
            Jinu ka certificate dekho 📜
          </Button>
          {nope && <Button onClick={retry}>Achha chalo, YES 💗</Button>}
        </motion.div>
      </div>
    </Scene>
  )
}

export default function S7Celebrate({ answer, next, setAnswer }: { answer: Answer; next: () => void; setAnswer: (a: Answer) => void }) {
  const [stage, setStage] = useState(0) // 0 celebration, 1 thank-you, 2 hugged
  const yes = answer === 'yes'

  useEffect(() => {
    if (!yes) return
    music.setMood('celebrate')
    music.chime(true)
    const stop = celebrate(4500)
    const id = window.setTimeout(() => setStage(1), 4200)
    return () => {
      stop()
      clearTimeout(id)
      music.setMood('calm')
    }
  }, [yes])

  if (!yes) return <Gentle answer={answer} next={next} retry={() => setAnswer('yes')} />

  const hugged = stage === 2
  return (
    <Scene label="Bittu forgave Jinu">
      <Flower className="-top-10 -left-10 h-40 w-40 sm:h-56 sm:w-56" delay={0.3} />
      <Flower className="-top-8 -right-12 h-36 w-36 sm:h-52 sm:w-52" color="#c7b4ea" delay={0.5} />
      <Flower className="-bottom-12 -left-8 h-36 w-36 sm:h-52 sm:w-52" color="#ffcfae" delay={0.7} />
      <Flower className="-right-10 -bottom-10 h-44 w-44 sm:h-60 sm:w-60" delay={0.9} />
      <Flower className="top-1/3 -left-14 hidden h-28 w-28 sm:block" color="#ffc4d6" delay={1.1} />
      <Flower className="top-1/2 -right-14 hidden h-28 w-28 sm:block" color="#ffe2a3" delay={1.3} />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
        <motion.h2
          className="text-glow text-4xl leading-[1.05] font-extrabold text-cream sm:text-6xl"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 11 }}
        >
          YAYYYYY! BITTU FORGAVE JINU! 🥹💗
        </motion.h2>
        <motion.div className="mt-3 space-y-1 text-lg text-cream/90 sm:text-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          <p>
            <span className="mr-2 rounded-md bg-rose-deep px-2 py-0.5 text-sm font-bold text-white">Breaking News</span>School debate officially over!
          </p>
          <p>Jinu is now the happiest mastikhor!</p>
        </motion.div>

        {/* the two of them, drawn together */}
        <div className="relative mt-8 flex items-end justify-center">
          <AnimatePresence>
            {hugged && (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute top-[54%] left-1/2 z-20 w-[96%] -translate-x-1/2 -translate-y-1/2"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: [0.5, 1.08, 1], opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <motion.svg viewBox="0 0 32 30" className="w-full" animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 1.2, repeat: Infinity }} style={{ filter: 'drop-shadow(0 0 14px rgba(255,214,140,.95)) drop-shadow(0 0 32px rgba(255,150,190,.8))' }}>
                  <path d="M16 29S1 19.5 1 9.6A8.3 8.3 0 0 1 16 4.8 8.3 8.3 0 0 1 31 9.6C31 19.5 16 29 16 29Z" fill="none" stroke="#ffe2a3" strokeWidth=".7" />
                </motion.svg>
              </motion.div>
            )}
          </AnimatePresence>

          <Arch
            src={BITTU}
            alt="Bittu"
            className="relative z-10 w-[36vw] max-w-[200px]"
            initial={{ x: '-60vw', rotate: -20 }}
            animate={{ x: hugged ? 18 : 8, rotate: hugged ? 7 : -4 }}
            transition={{ type: 'spring', stiffness: 60, damping: 12, delay: hugged ? 0 : 0.4 }}
          />
          <GoldenHeart className="relative z-30 -mx-6 mb-[40%] h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
          <Arch
            src={JINU}
            alt="Jinu"
            className="relative z-10 w-[36vw] max-w-[200px]"
            initial={{ x: '60vw', rotate: 20 }}
            animate={{ x: hugged ? -18 : -8, rotate: hugged ? -7 : 4 }}
            transition={{ type: 'spring', stiffness: 60, damping: 12, delay: hugged ? 0 : 0.4 }}
          />
        </div>

        <div className="mt-14 min-h-40" aria-live="polite">
          <AnimatePresence mode="wait">
            {stage === 1 && (
              <motion.div key="thanks" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col items-center">
                <p className="font-hand text-2xl text-cream sm:text-3xl">Thank you for understanding my silly masti.</p>
                <motion.p className="text-glow mt-1 font-hand text-2xl text-cream sm:text-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
                  I'll be more thoughtful next time. Promise!
                </motion.p>
                <motion.div className="mt-6" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2, type: 'spring' }}>
                  <Button
                    onClick={() => {
                      setStage(2)
                      music.chime()
                      heartBurst(0.5, 0.55, 60)
                    }}
                  >
                    Send Jinu a virtual hug! 🫂
                  </Button>
                </motion.div>
              </motion.div>
            )}
            {hugged && (
              <motion.div key="always" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-col items-center">
                <p className="flex items-center gap-2 text-2xl font-extrabold text-cream sm:text-4xl">
                  Bittu ki smile &gt; Jinu ka school debate. <Heart className="h-7 w-7" fill="#ffe2a3" />
                </p>
                <p className="mt-1 font-hand text-2xl text-gold">Always.</p>
                <motion.div className="mt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}>
                  <Button variant="soft" onClick={next}>
                    Ek aakhri surprise 📜
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Scene>
  )
}
