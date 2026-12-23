import { AnimatePresence, motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import type { Tone } from './Ambient'

export const BITTU = '/media/bittu.webp'
export const JINU = '/media/jinu.webp'

const SKY: Record<Tone, string> = {
  dusk: 'radial-gradient(120% 70% at 50% 110%, #b8507f 0%, transparent 60%), radial-gradient(80% 50% at 85% 0%, #6d3a8a 0%, transparent 70%), linear-gradient(180deg, #2a1331 0%, #4a2150 55%, #7a3466 100%)',
  rose: 'radial-gradient(90% 60% at 50% 105%, #ffb59a 0%, transparent 60%), radial-gradient(70% 50% at 10% 10%, #7d3f8f 0%, transparent 70%), linear-gradient(180deg, #3b1a45 0%, #8c3d72 60%, #d8708a 100%)',
  theater: 'radial-gradient(70% 55% at 50% 45%, #5e2a4e 0%, transparent 70%), linear-gradient(180deg, #1c0c22 0%, #2d1433 60%, #3b1838 100%)',
  dawn: 'radial-gradient(80% 60% at 15% 10%, #ffffff 0%, transparent 60%), radial-gradient(70% 60% at 100% 100%, #dcc8f0 0%, transparent 70%), linear-gradient(170deg, #fff2e8 0%, #fbd6dd 55%, #e9d4f2 100%)',
  gold: 'radial-gradient(60% 45% at 50% 42%, rgba(255,205,150,.75) 0%, transparent 65%), radial-gradient(90% 60% at 50% 110%, #d9658f 0%, transparent 60%), linear-gradient(180deg, #431d4b 0%, #873a70 55%, #b44f7c 100%)',
}

export function Sky({ tone }: { tone: Tone }) {
  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <AnimatePresence initial={false}>
        <motion.div
          key={tone}
          className="absolute inset-0"
          style={{ background: SKY[tone] }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />
      </AnimatePresence>
    </div>
  )
}

/** Gold jharokha-arch frame around an original character image (3:4, uncropped). */
export function Arch({
  src,
  alt,
  className = '',
  glow = false,
  ...rest
}: { src: string; alt: string; className?: string; glow?: boolean } & HTMLMotionProps<'div'>) {
  return (
    <motion.div className={`relative ${className}`} {...rest}>
      {glow && (
        <div
          aria-hidden
          className="arch absolute -inset-6 opacity-80 blur-2xl"
          style={{ background: 'radial-gradient(closest-side, rgba(255,214,160,.85), rgba(246,184,200,.35) 60%, transparent)' }}
        />
      )}
      <div className="arch gold-ring relative p-[5px] shadow-[0_24px_50px_-18px_rgba(20,5,25,.7)]">
        <div className="arch relative overflow-hidden bg-plum" style={{ aspectRatio: '3 / 4' }}>
          <img src={src} alt={alt} draggable={false} className="h-full w-full select-none object-cover" />
          <div aria-hidden className="pointer-events-none absolute inset-0 arch shadow-[inset_0_0_0_1px_rgba(255,240,200,.5),inset_0_-30px_40px_-20px_rgba(60,20,60,.35)]" />
        </div>
      </div>
    </motion.div>
  )
}

export function Button({
  children,
  variant = 'glow',
  className = '',
  ...rest
}: { children: ReactNode; variant?: 'glow' | 'soft' | 'ink'; className?: string } & HTMLMotionProps<'button'>) {
  const v =
    variant === 'glow'
      ? 'glow-btn px-7 py-3.5 text-lg sm:text-xl'
      : variant === 'soft'
        ? 'soft-btn px-6 py-3 text-base sm:text-lg'
        : 'bg-ink text-cream px-6 py-3 text-base sm:text-lg shadow-[0_10px_24px_-10px_rgba(58,29,63,.8)]'
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      className={`cursor-pointer rounded-full font-bold tracking-wide ${v} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  )
}

/** Types text out softly. Calls onDone once finished. */
export function Typewriter({
  text,
  speed = 42,
  delay = 0,
  onDone,
  className = '',
  cursor = true,
}: {
  text: string
  speed?: number
  delay?: number
  onDone?: () => void
  className?: string
  cursor?: boolean
}) {
  const reduce = useReducedMotion()
  const chars = Array.from(text)
  const [n, setN] = useState(reduce ? chars.length : 0)

  useEffect(() => {
    if (reduce) {
      const id = window.setTimeout(() => onDone?.(), 400)
      return () => clearTimeout(id)
    }
    let i = 0
    let id = 0
    const tick = () => {
      i++
      setN(i)
      if (i < chars.length) {
        const ch = chars[i - 1]
        const pause = ch === '.' || ch === '!' || ch === '?' ? speed * 5 : ch === ',' ? speed * 3 : speed
        id = window.setTimeout(tick, pause)
      } else {
        id = window.setTimeout(() => onDone?.(), 350)
      }
    }
    id = window.setTimeout(tick, delay)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden>{chars.slice(0, n).join('')}</span>
      {cursor && n < chars.length && (
        <span aria-hidden className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.1em] animate-pulse bg-current" />
      )}
      <span aria-hidden className="invisible">
        {chars.slice(n).join('')}
      </span>
    </span>
  )
}

/** A string of warm fairy lights swinging across the top of a scene. */
export function FairyLights({ className = '' }: { className?: string }) {
  const bulbs = Array.from({ length: 15 }, (_, i) => i)
  const colors = ['#ffe2a3', '#ffc4d6', '#fff1c4', '#e8b4f0']
  return (
    <svg aria-hidden viewBox="0 0 1000 120" preserveAspectRatio="xMidYMin slice" className={`pointer-events-none absolute inset-x-0 top-0 h-20 w-full sm:h-28 ${className}`}>
      <path d="M-10 6 Q 500 150 1010 6" fill="none" stroke="rgba(255,235,210,.45)" strokeWidth="1.5" />
      {bulbs.map((i) => {
        const t = (i + 0.5) / bulbs.length
        const x = (1 - t) ** 2 * -10 + 2 * (1 - t) * t * 500 + t * t * 1010
        const y = (1 - t) ** 2 * 6 + 2 * (1 - t) * t * 150 + t * t * 6
        const c = colors[i % colors.length]
        return (
          <g key={i}>
            <circle cx={x} cy={y + 8} r="14" fill={c} opacity=".25">
              <animate attributeName="opacity" values=".12;.38;.12" dur={`${2 + (i % 4) * 0.6}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={x} cy={y + 8} r="4.5" fill={c} />
          </g>
        )
      })}
    </svg>
  )
}

/** Hand-drawn style signature that writes itself. */
export function Signature({ className = '', color = '#a8761f', delay = 0 }: { className?: string; color?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 220 80" className={className} aria-label="Jinu's signature" role="img">
      <motion.path
        d="M18 30 C 30 22, 40 22, 38 34 C 36 50, 22 62, 12 58 C 4 54, 14 44, 24 48 M54 40 C 54 48, 52 54, 54 58 M55 28 l1 1 M66 58 C 66 48, 68 40, 74 40 C 80 40, 80 52, 80 58 M92 42 C 90 54, 96 60, 104 56 C 110 52, 110 44, 110 40 C 110 52, 112 58, 118 58 C 140 58, 160 40, 200 46"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ pathLength: { duration: 2.2, ease: 'easeInOut', delay }, opacity: { duration: 0.2, delay } }}
      />
      <motion.path
        d="M140 66 C 160 70, 180 66, 196 62"
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, delay: delay + 2.1 }}
      />
    </svg>
  )
}

export function Heart({ className = '', fill = '#e8679a' }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 32 30" className={className} aria-hidden>
      <path d="M16 29S1 19.5 1 9.6A8.3 8.3 0 0 1 16 4.8 8.3 8.3 0 0 1 31 9.6C31 19.5 16 29 16 29Z" fill={fill} />
    </svg>
  )
}

/** Shared scene shell: full screen, scrollable on tiny screens, centred content. */
export function Scene({ children, className = '', label }: { children: ReactNode; className?: string; label: string }) {
  return (
    <motion.section
      aria-label={label}
      className={`scene-scroll absolute inset-0 z-20 ${className}`}
      initial={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.97, filter: 'blur(8px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex min-h-full w-full flex-col items-center justify-center px-5 py-16 sm:px-8">{children}</div>
    </motion.section>
  )
}
