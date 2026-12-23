import { useEffect, useRef } from 'react'

export type Tone = 'dusk' | 'rose' | 'theater' | 'dawn' | 'gold'

type Kind = 'heart' | 'petal' | 'firefly'
type P = {
  kind: Kind
  x: number
  y: number
  z: number // depth 0.3..1 (parallax + size)
  vx: number
  vy: number
  rot: number
  vr: number
  size: number
  hue: string
  phase: number
}

const PALETTE: Record<Tone, string[]> = {
  dusk: ['#f6b8c8', '#ffd6e4', '#c7b4ea', '#ffe2a3'],
  rose: ['#ffc4d6', '#ffd9c2', '#e8b4f0', '#ffe2a3'],
  theater: ['#ffcfae', '#ffe2a3', '#f6b8c8'],
  dawn: ['#f39bb8', '#e8679a', '#b79be0', '#f2b07c'],
  gold: ['#ffe2a3', '#ffc4d6', '#ffffff', '#f6b8c8'],
}

function heartPath(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath()
  ctx.moveTo(0, s * 0.35)
  ctx.bezierCurveTo(-s * 1.1, -s * 0.35, -s * 0.45, -s * 1.05, 0, -s * 0.45)
  ctx.bezierCurveTo(s * 0.45, -s * 1.05, s * 1.1, -s * 0.35, 0, s * 0.35)
  ctx.closePath()
}

/**
 * One canvas for every floating heart, petal and firefly in the film.
 * Depth-based parallax follows the pointer (or device tilt) gently.
 */
export function Ambient({ tone, density = 1 }: { tone: Tone; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const toneRef = useRef(tone)
  const densityRef = useRef(density)
  toneRef.current = tone
  densityRef.current = density

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let parts: P[] = []
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const spawn = (anywhere: boolean): P => {
      const pal = PALETTE[toneRef.current]
      const r = Math.random()
      const kind: Kind = r < 0.38 ? 'heart' : r < 0.7 ? 'petal' : 'firefly'
      const z = 0.3 + Math.random() * 0.7
      return {
        kind,
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 20,
        z,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(0.15 + Math.random() * 0.45) * z,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.02,
        size: (kind === 'firefly' ? 1.6 : kind === 'heart' ? 7 : 6) * (0.6 + z),
        hue: kind === 'firefly' ? '#ffe9b0' : pal[Math.floor(Math.random() * pal.length)],
        phase: Math.random() * Math.PI * 2,
      }
    }

    const target = () => {
      const area = (w * h) / (1280 * 800)
      const base = reduce ? 14 : 46
      return Math.round(base * Math.min(1.3, Math.max(0.45, area)) * densityRef.current)
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      parts = Array.from({ length: target() }, () => spawn(true))
    }

    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / w - 0.5) * 2
      pointer.ty = (e.clientY / h - 0.5) * 2
    }
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return
      pointer.tx = Math.max(-1, Math.min(1, e.gamma / 30))
      pointer.ty = Math.max(-1, Math.min(1, (e.beta - 40) / 30))
    }

    let t = 0
    const frame = () => {
      t += 1
      pointer.x += (pointer.tx - pointer.x) * 0.04
      pointer.y += (pointer.ty - pointer.y) * 0.04
      ctx.clearRect(0, 0, w, h)

      const want = target()
      while (parts.length < want) parts.push(spawn(false))
      if (parts.length > want) parts.length = want

      const speed = reduce ? 0.25 : 1
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i]
        p.x += (p.vx + Math.sin(t * 0.01 + p.phase) * 0.25 * p.z) * speed
        p.y += p.vy * speed
        p.rot += p.vr * speed
        if (p.y < -30 || p.x < -40 || p.x > w + 40) parts[i] = spawn(false)

        const px = p.x - pointer.x * 22 * p.z
        const py = p.y - pointer.y * 14 * p.z
        ctx.save()
        ctx.translate(px, py)
        if (p.kind === 'firefly') {
          const flick = 0.45 + 0.55 * Math.abs(Math.sin(t * 0.03 + p.phase))
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 6)
          g.addColorStop(0, `rgba(255,236,180,${0.9 * flick})`)
          g.addColorStop(0.25, `rgba(255,214,140,${0.35 * flick})`)
          g.addColorStop(1, 'rgba(255,214,140,0)')
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(0, 0, p.size * 6, 0, Math.PI * 2)
          ctx.fill()
        } else if (p.kind === 'heart') {
          ctx.rotate(Math.sin(t * 0.02 + p.phase) * 0.35)
          ctx.globalAlpha = 0.35 + p.z * 0.5
          ctx.fillStyle = p.hue
          heartPath(ctx, p.size)
          ctx.fill()
        } else {
          ctx.rotate(p.rot)
          ctx.globalAlpha = 0.3 + p.z * 0.45
          ctx.fillStyle = p.hue
          ctx.beginPath()
          ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.globalAlpha *= 0.5
          ctx.fillStyle = '#fff'
          ctx.beginPath()
          ctx.ellipse(-p.size * 0.25, -p.size * 0.1, p.size * 0.35, p.size * 0.12, 0, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }
      raf = requestAnimationFrame(frame)
    }

    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) raf = requestAnimationFrame(frame)
    }

    resize()
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('deviceorientation', onTilt, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('deviceorientation', onTilt)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-10" />
}
