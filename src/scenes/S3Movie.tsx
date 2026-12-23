import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Button, Scene } from '../components/ui'
import { music } from '../lib/music'

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

function Icon({ d, title }: { d: string; title: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
      <title>{title}</title>
      <path d={d} fill="currentColor" />
    </svg>
  )
}
const ICONS = {
  play: 'M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z',
  pause: 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z',
  replay: 'M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7Z',
  sound: 'M4 9v6h4l5 4V5L8 9H4Zm12.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4Zm-2.5-7.8v2.1a7 7 0 0 1 0 11.4v2.1a9 9 0 0 0 0-15.6Z',
  muted: 'M4 9v6h4l5 4V5L8 9H4Zm12.6 3 2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4-2.7-2.7Z',
  full: 'M4 4h6v2H6v4H4V4Zm10 0h6v6h-2V6h-4V4ZM4 14h2v4h4v2H4v-6Zm14 0h2v6h-6v-2h4v-4Z',
}

export default function S3Movie({ next }: { next: () => void }) {
  const video = useRef<HTMLVideoElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(false)
  const [ended, setEnded] = useState(false)
  const [t, setT] = useState(0)
  const [dur, setDur] = useState(15)

  useEffect(() => () => music.duck(false), [])

  const play = () => {
    const v = video.current!
    if (v.ended) v.currentTime = 0
    void v.play()
  }
  const toggle = () => (video.current!.paused ? play() : video.current!.pause())
  const replay = () => {
    const v = video.current!
    v.currentTime = 0
    void v.play()
  }
  const toggleMute = () => {
    const v = video.current!
    v.muted = !v.muted
    setMuted(v.muted)
  }
  const fullscreen = () => {
    const v = video.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void }
    const el = stage.current!
    if (document.fullscreenElement) void document.exitFullscreen()
    else if (el.requestFullscreen) void el.requestFullscreen()
    else v.webkitEnterFullscreen?.()
  }

  return (
    <Scene label="A little movie made for you">
      {/* golden spotlight */}
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 h-[70vh]" style={{ background: 'conic-gradient(from 180deg at 50% -10%, transparent 160deg, rgba(255,214,150,.16) 175deg, rgba(255,214,150,.22) 180deg, rgba(255,214,150,.16) 185deg, transparent 200deg)' }} />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        <motion.h2
          className="text-glow max-w-[24ch] text-3xl leading-tight font-extrabold text-cream sm:text-4xl xl:text-5xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Because a simple sorry didn't feel enough...
        </motion.h2>
        <motion.p className="mt-3 font-hand text-xl text-blush sm:text-2xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
          So I made something especially for you, Bittu.
        </motion.p>

        {/* the theatre frame */}
        <motion.div
          className="relative mt-6 w-full"
          style={{ maxWidth: 'min(100%, 76dvh)' }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="gold-ring rounded-[1.6rem] p-[6px] shadow-[0_40px_90px_-30px_rgba(0,0,0,.9),0_0_70px_-10px_rgba(255,200,140,.35)] sm:rounded-[2rem] sm:p-2">
            {/* marquee bulbs */}
            <div aria-hidden className="pointer-events-none absolute inset-x-6 -top-[3px] flex justify-between">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#fff3c9] shadow-[0_0_8px_2px_rgba(255,225,150,.8)]" style={{ animation: `halo ${1.6 + (i % 3) * 0.4}s ease-in-out infinite` }} />
              ))}
            </div>

            <div ref={stage} className="relative overflow-hidden rounded-[1.2rem] bg-black sm:rounded-[1.5rem]">
              <video
                ref={video}
                src="/media/jinu-movie.mp4"
                poster="/media/movie-poster.jpg"
                playsInline
                preload="metadata"
                className="block aspect-[7/4] w-full bg-black object-contain"
                onPlay={() => {
                  setPlaying(true)
                  setStarted(true)
                  setEnded(false)
                  music.duck(true)
                }}
                onPause={() => {
                  setPlaying(false)
                  music.duck(false)
                }}
                onEnded={() => {
                  setEnded(true)
                  setPlaying(false)
                  music.duck(false)
                }}
                onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 15)}
                onClick={toggle}
              />

              {/* velvet curtains */}
              <motion.div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/2 origin-left" style={{ background: 'repeating-linear-gradient(90deg,#8e2a55 0 14px,#b23f6e 14px 26px,#7a2049 26px 40px)' }} initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ delay: 1.6, duration: 1.6, ease: [0.65, 0, 0.35, 1] }} />
              <motion.div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-1/2 origin-right" style={{ background: 'repeating-linear-gradient(90deg,#7a2049 0 14px,#b23f6e 14px 26px,#8e2a55 26px 40px)' }} initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ delay: 1.6, duration: 1.6, ease: [0.65, 0, 0.35, 1] }} />

              {/* big play */}
              <AnimatePresence>
                {!playing && (
                  <motion.button
                    type="button"
                    onClick={ended ? replay : play}
                    aria-label={ended ? 'Watch the movie again' : started ? 'Resume the movie' : 'Play the movie'}
                    className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full glow-btn sm:h-20 sm:w-20"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ delay: started ? 0 : 2.6 }}
                  >
                    <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8" aria-hidden>
                      <path d={ended ? ICONS.replay : ICONS.play} fill="currentColor" />
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>

              {/* controls */}
              <div className={`absolute inset-x-0 bottom-0 flex items-center gap-1 bg-gradient-to-t from-black/75 to-transparent px-2 pt-8 pb-2 text-cream transition-opacity duration-300 sm:gap-2 sm:px-4 sm:pb-3 ${started ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
                <button type="button" onClick={toggle} className="rounded-full p-2 hover:bg-white/15" aria-label={playing ? 'Pause' : 'Play'}>
                  <Icon d={playing ? ICONS.pause : ICONS.play} title={playing ? 'Pause' : 'Play'} />
                </button>
                <button type="button" onClick={replay} className="rounded-full p-2 hover:bg-white/15" aria-label="Replay from the start">
                  <Icon d={ICONS.replay} title="Replay" />
                </button>
                <input
                  type="range"
                  min={0}
                  max={dur}
                  step={0.05}
                  value={t}
                  aria-label="Seek"
                  onChange={(e) => {
                    video.current!.currentTime = Number(e.target.value)
                    setT(Number(e.target.value))
                  }}
                  className="mx-1 h-1 min-w-0 flex-1 cursor-pointer accent-rose"
                />
                <span className="w-[5.5rem] shrink-0 text-center text-xs whitespace-nowrap tabular-nums opacity-80 sm:text-sm">
                  {fmt(t)} / {fmt(dur)}
                </span>
                <button type="button" onClick={toggleMute} className="rounded-full p-2 hover:bg-white/15" aria-label={muted ? 'Unmute movie' : 'Mute movie'}>
                  <Icon d={muted ? ICONS.muted : ICONS.sound} title={muted ? 'Unmute' : 'Mute'} />
                </button>
                <button type="button" onClick={fullscreen} className="rounded-full p-2 hover:bg-white/15" aria-label="Fullscreen">
                  <Icon d={ICONS.full} title="Fullscreen" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex min-h-16 flex-col items-center gap-3">
          <AnimatePresence mode="wait">
            {ended ? (
              <motion.div key="next" initial={{ opacity: 0, y: 16, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 15 }}>
                <Button onClick={next}>Jinu ki ek aur baat sunogi? 🥺</Button>
              </motion.div>
            ) : (
              started && (
                <motion.button key="skip" type="button" onClick={next} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 6 }} className="cursor-pointer text-sm text-cream/55 underline underline-offset-4 hover:text-cream">
                  Skip to the next part
                </motion.button>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </Scene>
  )
}
