import { motion } from 'motion/react'
import { useRef, useState } from 'react'
import { BITTU, Button, Heart, JINU, Scene, Signature } from '../components/ui'
import { music } from '../lib/music'

function Seal() {
  const points = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2
    const r = i % 2 ? 44 : 50
    return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`
  }).join(' ')
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-label="Golden seal of sincere sorry" role="img">
      <defs>
        <radialGradient id="seal" cx="35%" cy="30%">
          <stop offset="0" stopColor="#fff1c4" />
          <stop offset=".5" stopColor="#e0b252" />
          <stop offset="1" stopColor="#a8761f" />
        </radialGradient>
        <path id="ring" d="M50 50 m-31 0 a31 31 0 1 1 62 0 a31 31 0 1 1 -62 0" />
      </defs>
      <polygon points={points} fill="url(#seal)" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="#fff6dc" strokeOpacity=".7" strokeWidth="1" />
      <text fontSize="7.8" fontWeight="800" fill="#5a3606" letterSpacing="1.2" fontFamily="Baloo 2, sans-serif">
        <textPath href="#ring">SINCERE SORRY • 100% GENUINE •</textPath>
      </text>
      <path d="M50 64S36 55.5 36 46.6A7.4 7.4 0 0 1 50 42.3a7.4 7.4 0 0 1 14 4.3C64 55.5 50 64 50 64Z" fill="#e8679a" stroke="#fff6dc" strokeWidth="1.2" />
    </svg>
  )
}

const ROWS = [
  ['Reason', 'Excessive school-related masti.'],
  ['Commitment', 'Be more thoughtful before teasing.'],
  ['Important reminder', "Bittu's happiness matters more than winning silly arguments."],
]

export default function S8Certificate({ restart }: { restart: () => void }) {
  const cert = useRef<HTMLDivElement>(null)
  const [saving, setSaving] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

  const save = async () => {
    if (!cert.current) return
    setSaving('saving')
    try {
      const { toPng } = await import('html-to-image')
      const url = await toPng(cert.current, { pixelRatio: Math.max(2, window.devicePixelRatio), cacheBust: true })
      const a = document.createElement('a')
      a.href = url
      a.download = 'bittu-masti-apology-certificate.png'
      a.click()
      setSaving('saved')
      music.chime(true)
    } catch {
      setSaving('error')
    }
  }

  return (
    <Scene label="Jinu's apology certificate" className="text-ink">
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 90, damping: 15 }}
          className="w-full"
        >
          {/* everything inside this node becomes the saved image */}
          <div ref={cert} className="gold-ring rounded-[1.5rem] p-[7px] shadow-[0_40px_80px_-36px_rgba(90,30,70,.75)]">
            <div className="relative overflow-hidden rounded-[1.15rem] px-5 py-8 sm:px-12 sm:py-10" style={{ background: 'radial-gradient(90% 70% at 0% 0%, #ffe3ea 0%, transparent 55%), radial-gradient(80% 70% at 100% 100%, #ece0fb 0%, transparent 60%), #fff8ef' }}>
              <div aria-hidden className="pointer-events-none absolute inset-2.5 rounded-[0.9rem] border border-gold/70 sm:inset-3.5" />
              <div aria-hidden className="pointer-events-none absolute inset-4 rounded-[0.7rem] border border-dashed border-gold/50 sm:inset-5" />

              <div className="relative flex flex-col items-center text-center">
                <div className="flex items-center gap-3 text-gold-deep">
                  <Heart className="h-4 w-4" fill="#e0b252" />
                  <span className="text-sm font-bold sm:text-base">Issued by Jinu</span>
                  <Heart className="h-4 w-4" fill="#e0b252" />
                </div>
                <h2 className="mt-2 text-[1.6rem] leading-tight font-extrabold tracking-wide text-plum sm:text-4xl">OFFICIAL MASTI APOLOGY CERTIFICATE</h2>

                <div className="mt-5 flex items-center gap-4 sm:gap-6">
                  <img src={BITTU} alt="" className="arch h-20 w-[3.75rem] object-cover ring-2 ring-gold sm:h-28 sm:w-[5.25rem]" />
                  <div>
                    <p className="text-sm font-semibold text-plum/70 sm:text-base">proudly presented to</p>
                    <p className="font-script text-6xl leading-none text-rose-deep sm:text-8xl">Bittu</p>
                  </div>
                  <img src={JINU} alt="" className="arch h-20 w-[3.75rem] object-cover ring-2 ring-gold sm:h-28 sm:w-[5.25rem]" />
                </div>

                <dl className="mt-6 grid w-full max-w-xl gap-3 text-left sm:mt-8">
                  {ROWS.map(([k, v]) => (
                    <div key={k} className="grid gap-0.5 border-b border-gold/30 pb-2 sm:grid-cols-[11rem_1fr] sm:gap-4">
                      <dt className="text-sm font-bold text-gold-deep sm:text-base">{k}</dt>
                      <dd className="font-hand text-lg leading-snug text-ink sm:text-xl">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex w-full max-w-xl items-end justify-between gap-4">
                  <div className="h-20 w-20 shrink-0 sm:h-24 sm:w-24">
                    <Seal />
                  </div>
                  <div className="text-xs text-plum/60 sm:text-sm">{date}</div>
                  <div className="flex flex-col items-center">
                    <Signature className="h-12 w-32 sm:h-14 sm:w-40" delay={0.8} />
                    <span className="border-t border-plum/30 px-4 pt-1 text-xs font-semibold text-plum/70 sm:text-sm">Jinu, chief mastikhor</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 flex flex-col items-center gap-2">
          <Button variant="ink" onClick={save} disabled={saving === 'saving'}>
            {saving === 'saving' ? 'Saving...' : saving === 'saved' ? 'Saved! Save again' : 'Save certificate as image'}
          </Button>
          <p className="h-5 text-sm text-plum/70" role="status">
            {saving === 'saved' && 'Check your downloads folder 💗'}
            {saving === 'error' && "Couldn't create the image. Try a screenshot instead."}
          </p>
        </div>

        {/* the final line */}
        <motion.p
          className="mt-10 max-w-[28ch] text-center font-hand text-2xl leading-relaxed text-plum sm:text-[2rem]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 1.2 }}
        >
          School kaun sa best tha, woh chhodo Bittu... Tumhari smile best hai, aur Jinu ko bas wahi wapas chahiye. 🥺❤️
        </motion.p>

        <motion.div className="mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6 }}>
          <button type="button" onClick={restart} className="cursor-pointer rounded-full px-5 py-2 text-base font-semibold text-plum/80 ring-1 ring-plum/30 transition hover:bg-plum/10">
            ↺ Watch it all again
          </button>
        </motion.div>
      </div>
    </Scene>
  )
}
