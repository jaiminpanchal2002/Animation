import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Arch, BITTU, Button, JINU, Scene, Signature } from '../components/ui'
import { heartBurst } from '../lib/fx'
import { music } from '../lib/music'

const PARAS = [
  'Woh sab school wali baatein bas masti mein bol raha tha yaar.',
  "Sach mein, mera intention tumhe hurt karna bilkul nahi tha. Lekin agar meri wajah se tumhe bura laga, toh sirf 'masti thi' bol dena enough nahi hai.",
  "I'm genuinely sorry.",
  'Tumhari memories tumhare liye special hain, aur mujhe unka mazaak nahi banana chahiye tha.',
  'Honestly, meri school wali debate jeetne se zyada important tumhari happiness hai mere liye.',
  'Main tumhe hasana chahta hoon, hurt nahi karna.',
  'Sorry naaa, Bittu! 🥺',
]

function Chocolate({ onOpened }: { onOpened: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      className="paper mx-auto mt-10 w-full max-w-md rounded-[2rem] p-5 text-center shadow-[0_24px_60px_-28px_rgba(90,30,70,.6)]"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 15 }}
    >
      <p className="text-lg font-bold text-rose-deep">Emergency chocolate delivery 🍫</p>
      <motion.button
        type="button"
        aria-label={open ? 'Chocolate box, opened' : 'Tap to open the chocolate box'}
        aria-expanded={open}
        onClick={(e) => {
          if (open) return
          setOpen(true)
          music.chime(true)
          const r = e.currentTarget.getBoundingClientRect()
          heartBurst((r.left + r.width / 2) / window.innerWidth, (r.top + r.height / 3) / window.innerHeight, 40)
          onOpened()
        }}
        className="relative mx-auto mt-2 block w-44 cursor-pointer mix-blend-multiply sm:w-52"
        animate={open ? { rotate: 0, scale: 1.04 } : { rotate: [0, -4, 4, -3, 3, 0] }}
        transition={open ? { type: 'spring' } : { duration: 0.9, repeat: Infinity, repeatDelay: 1.4 }}
      >
        <img src="/media/chocolate.webp" alt="" className="w-full" draggable={false} />
        {!open && <span className="absolute -right-2 top-2 rounded-full bg-rose px-2.5 py-0.5 text-sm font-bold text-white shadow">Tap me</span>}
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.p
            className="mt-2 font-hand text-xl leading-snug text-ink"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.6 }}
          >
            Har chocolate ke saath ek extra sorry free hai. Gussa thoda sa melt hua kya? 🍫💗
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function S5Letter({ next }: { next: () => void }) {
  const [n, setN] = useState(0)
  const [opened, setOpened] = useState(false)
  const done = n > PARAS.length
  const tail = useRef<HTMLDivElement>(null)

  // keep the newest line in view as the letter writes itself
  useEffect(() => {
    if (n < 2) return
    const id = window.setTimeout(() => tail.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 250)
    return () => clearTimeout(id)
  }, [n, opened])

  useEffect(() => {
    if (done) return
    const len = n === 0 ? 0 : PARAS[n - 1]?.length ?? 0
    const id = window.setTimeout(() => setN((v) => v + 1), n === 0 ? 1600 : 900 + len * 32)
    return () => clearTimeout(id)
  }, [n, done])

  return (
    <Scene label="Jinu's letter" className="text-ink">
      <div className="relative z-10 grid w-full max-w-6xl grid-cols-2 items-start gap-4 lg:grid-cols-[1fr_minmax(0,36rem)_1fr] lg:gap-10">
        {/* portraits */}
        <Arch src={BITTU} alt="Bittu" glow className="col-start-1 row-start-1 mx-auto w-[34vw] max-w-[230px] lg:sticky lg:top-24 lg:mt-24" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0, y: [0, -6, 0] }} transition={{ opacity: { duration: 1 }, x: { duration: 1 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }} />
        <Arch src={JINU} alt="Jinu" glow className="col-start-2 row-start-1 mx-auto w-[34vw] max-w-[230px] lg:sticky lg:top-24 lg:col-start-3 lg:mt-24" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0, y: [0, -6, 0] }} transition={{ opacity: { duration: 1 }, x: { duration: 1 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 } }} />

        {/* the letter */}
        <div className="col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
          <motion.article
            className="paper relative origin-top rounded-[1.25rem] px-6 py-8 shadow-[0_40px_80px_-40px_rgba(90,30,70,.7),0_2px_0_rgba(255,255,255,.8)_inset] sm:px-10 sm:py-10"
            initial={{ scaleY: 0.06, opacity: 0, rotateX: 70 }}
            animate={{ scaleY: 1, opacity: 1, rotateX: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            style={{ transformPerspective: 1200 }}
          >
            {/* fold creases */}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-[#e8c9c0] to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-2/3 h-px bg-gradient-to-r from-transparent via-[#e8c9c0] to-transparent" />

            <div className="font-hand text-[1.15rem] leading-[1.75] sm:text-[1.3rem]" aria-live="polite">
              <motion.p className="mb-3 text-2xl font-bold text-rose-deep sm:text-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
                Dear Bittu,
              </motion.p>
              {PARAS.slice(0, n).map((p, i) => (
                <motion.p
                  key={i}
                  className={`mb-3 ${i === 2 || i === 6 ? 'font-bold text-rose-deep' : ''}`}
                  initial={{ opacity: 0, filter: 'blur(4px)', y: 6 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  transition={{ duration: 0.9 }}
                >
                  {p}
                </motion.p>
              ))}
              {done && (
                <motion.div className="mt-4 flex flex-col items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <span>— Tumhara mastikhor Jinu</span>
                  <Signature className="mt-1 h-14 w-40" />
                </motion.div>
              )}
            </div>
          </motion.article>

          {done && <Chocolate onOpened={() => setOpened(true)} />}

          <div ref={tail} className="mt-8 flex min-h-16 scroll-mb-8 justify-center">
            <AnimatePresence>
              {done && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: opened ? 0.8 : 3 }}>
                  <Button onClick={next}>Aage chalo 💌</Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Scene>
  )
}
