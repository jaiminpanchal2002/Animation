import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { cloneElement, useState } from 'react'
import { Ambient, type Tone } from './components/Ambient'
import { Sky } from './components/ui'
import { music } from './lib/music'
import S1Intro from './scenes/S1Intro'
import S2Confession from './scenes/S2Confession'
import S3Movie from './scenes/S3Movie'
import S4Debate from './scenes/S4Debate'
import S5Letter from './scenes/S5Letter'
import S6Forgive, { type Answer } from './scenes/S6Forgive'
import S7Celebrate from './scenes/S7Celebrate'
import S8Certificate from './scenes/S8Certificate'

const TONES: Tone[] = ['dusk', 'rose', 'theater', 'rose', 'dawn', 'dusk', 'gold', 'dawn']
const DENSITY = [1, 1, 0.5, 0.8, 0.7, 1.2, 1.4, 0.7]

export default function App() {
  // dev-only shortcut: ?scene=3 jumps straight to a scene while building
  const [scene, setScene] = useState(() => (import.meta.env.DEV ? Number(new URLSearchParams(location.search).get("scene") ?? 0) : 0))
  const [answer, setAnswer] = useState<Answer>('yes')
  const [muted, setMuted] = useState(false)
  const [started, setStarted] = useState(false)
  const [run, setRun] = useState(0) // bump to restart everything cleanly

  const go = (n: number) => {
    setScene(n)
    if (n > 0) setStarted(true)
  }
  const next = () => go(scene + 1)
  const tone: Tone = scene === 6 && answer !== 'yes' ? 'dusk' : TONES[scene]

  const views = [
    <S1Intro key="s1" next={next} />,
    <S2Confession key="s2" next={next} />,
    <S3Movie key="s3" next={next} />,
    <S4Debate key="s4" next={next} />,
    <S5Letter key="s5" next={next} />,
    <S6Forgive
      key="s6"
      answer={(a) => {
        setAnswer(a)
        next()
      }}
    />,
    <S7Celebrate key={`s7-${answer}`} answer={answer} setAnswer={setAnswer} next={next} />,
    <S8Certificate
      key="s8"
      restart={() => {
        setAnswer('yes')
        setRun((r) => r + 1)
        go(0)
      }}
    />,
  ]

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative h-dvh w-full overflow-hidden">
        <Sky tone={tone} />
        <Ambient tone={tone} density={DENSITY[scene]} />

        <AnimatePresence mode="wait">
          {cloneElement(views[scene], { key: `${run}-${scene}-${views[scene].key}` })}
        </AnimatePresence>

        <AnimatePresence>
          {started && (
            <motion.button
              type="button"
              onClick={() => {
                const m = !muted
                setMuted(m)
                music.setMuted(m)
              }}
              aria-pressed={muted}
              aria-label={muted ? 'Turn music on' : 'Turn music off'}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`fixed top-[max(1rem,env(safe-area-inset-top))] right-4 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full backdrop-blur-md ${
                tone === 'dawn' ? 'bg-plum/15 text-plum ring-1 ring-plum/25' : 'bg-white/15 text-cream ring-1 ring-white/30'
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                {muted ? (
                  <path fill="currentColor" d="M9 18V6l10-2v9.5a3 3 0 1 1-2-2.83V7.4l-6 1.2V16a3 3 0 1 1-2-2.83V18Zm-6.3-14.3 1.4-1.4 18 18-1.4 1.4-18-18Z" />
                ) : (
                  <path fill="currentColor" d="M9 18V6l10-2v11a3 3 0 1 1-2-2.83V7.4l-6 1.2V18a3 3 0 1 1-2-2.83Z" />
                )}
              </svg>
              {!muted && (
                <span aria-hidden className="absolute inset-0 animate-ping rounded-full ring-1 ring-current opacity-20" />
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  )
}
