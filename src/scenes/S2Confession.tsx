import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Arch, BITTU, Button, FairyLights, JINU, Scene } from '../components/ui'
import { music } from '../lib/music'

const MESSAGES = [
  'Bittu yaar... woh school wali baat ko lekar main bas tumhare saath masti kar raha tha. 🥺',
  'Mera school best, tumhara school aisa-waisa... bolke bas tumhe thoda tease kar raha tha.',
  'But honestly, ab lag raha hai ki meri masti thodi zyada ho gayi.',
  'I never wanted to make you feel bad about your school or the memories you have there.',
  'Tumhari school life aur tumhari memories tumhare liye special hain, aur mujhe unki respect karni chahiye.',
]
const FINALE = 'Jinu officially apni school wali debate wapas leta hai! 🙈'

export default function S2Confession({ next }: { next: () => void }) {
  const [i, setI] = useState(0)
  const finale = i >= MESSAGES.length
  const text = finale ? FINALE : MESSAGES[i]

  useEffect(() => {
    if (finale) return
    const ms = 2200 + text.length * 55
    const id = window.setTimeout(() => setI((v) => v + 1), ms)
    return () => clearTimeout(id)
  }, [i, finale, text])

  const advance = () => {
    if (!finale) setI((v) => v + 1)
  }

  return (
    <Scene label="Jinu's confession">
      <FairyLights className="fixed" />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
        {/* speech bubble */}
        <div className="relative mb-6 w-full max-w-xl sm:mb-8">
          <AnimatePresence mode="wait">
            <motion.button
              key={i}
              type="button"
              onClick={advance}
              aria-live="polite"
              initial={{ opacity: 0, y: 18, scale: 0.92, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: finale ? [0, -2, 2, -1, 0] : 0 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className={`relative block w-full cursor-pointer rounded-[2rem] px-6 py-5 text-left shadow-[0_20px_50px_-20px_rgba(20,5,25,.8)] sm:px-8 sm:py-6 ${
                finale ? 'bg-gold text-ink' : 'paper'
              }`}
            >
              <span className="mb-1 block text-sm font-bold text-rose-deep">{finale ? 'Official statement' : 'Jinu'}</span>
              <span className={`block leading-snug ${finale ? 'text-2xl font-extrabold sm:text-3xl' : 'font-hand text-xl sm:text-2xl'}`}>{text}</span>
              {/* tail pointing down to Jinu */}
              <span
                aria-hidden
                className={`absolute -bottom-3 right-[22%] h-6 w-6 rotate-45 rounded-sm ${finale ? 'bg-gold' : 'bg-[#fff6ec]'}`}
              />
            </motion.button>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-2" aria-hidden>
            {[...MESSAGES, FINALE].map((_, d) => (
              <span key={d} className={`h-1.5 rounded-full transition-all duration-500 ${d === i ? 'w-6 bg-cream' : d < i ? 'w-1.5 bg-cream/70' : 'w-1.5 bg-cream/25'}`} />
            ))}
          </div>
          {!finale && <p className="mt-2 text-center text-sm text-cream/60">Tap the bubble to read the next one</p>}
        </div>

        {/* the two of them */}
        <div className="flex items-end justify-center gap-4 sm:gap-10">
          <Arch
            src={BITTU}
            alt="Bittu in her pink outfit"
            className="w-[36vw] max-w-[210px] sm:w-[22vw]"
            initial={{ x: -120, opacity: 0, rotate: -6 }}
            animate={{ x: 0, opacity: 1, rotate: finale ? [-3, 3, -3] : -3 }}
            transition={finale ? { rotate: { duration: 0.6, repeat: 2 }, default: { type: 'spring', stiffness: 120, damping: 14 } } : { type: 'spring', stiffness: 120, damping: 14, delay: 0.3 }}
          />
          <motion.div
            initial={{ x: 120, opacity: 0, rotate: 6 }}
            animate={{ x: 0, opacity: 1, rotate: 3 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.5 }}
          >
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}>
              <Arch src={JINU} alt="Jinu in his maroon shirt and glasses" glow className="w-[40vw] max-w-[240px] sm:w-[25vw]" />
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-8 h-16">
          <AnimatePresence>
            {finale && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
                <Button
                  onClick={() => {
                    music.pop()
                    next()
                  }}
                >
                  Abhi aur bhi kuch hai...
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Scene>
  )
}
