import { useEffect, useRef } from 'react'

type Flake = { x: number; y: number; r: number; speed: number; drift: number; phase: number; opacity: number }

/** Nieve cayendo sobre toda la pantalla. Se pausa si la pestaña está oculta y respeta "reducir movimiento". */
export default function Snowfall({ density = 1 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let width = 0
    let height = 0
    let flakes: Flake[] = []
    let frame = 0
    const ratio = Math.min(window.devicePixelRatio || 1, 2)

    const makeFlake = (randomY: boolean): Flake => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      r: Math.random() * 2.4 + 0.8,
      speed: Math.random() * 0.6 + 0.35,
      drift: Math.random() * 0.6 + 0.2,
      phase: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.5 + 0.35,
    })

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.round(Math.min(160, (width * height) / 11000) * density)
      flakes = Array.from({ length: count }, () => makeFlake(true))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const flake of flakes) {
        flake.y += flake.speed * (1 + flake.r / 3)
        flake.phase += 0.01
        flake.x += Math.sin(flake.phase) * flake.drift * 0.5
        if (flake.y > height + 10) Object.assign(flake, makeFlake(false))
        ctx.beginPath()
        ctx.fillStyle = `rgba(255,255,255,${flake.opacity})`
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2)
        ctx.fill()
      }
      frame = window.requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      window.cancelAnimationFrame(frame)
      if (!document.hidden) frame = window.requestAnimationFrame(draw)
    }

    resize()
    frame = window.requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [density])

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />
}
