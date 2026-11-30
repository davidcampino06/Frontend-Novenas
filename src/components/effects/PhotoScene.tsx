import { useEffect, useRef } from 'react'

/**
 * Fondo del login: ilustración de Santa sobre el pueblo nevado (imagen generada por David)
 * con vida propia: zoom lento, estrellas que titilan, brillo de la luna y la estela mágica del trineo.
 */

// Tamaño original de la imagen y puntos de la estela (en coordenadas de la imagen).
const IMG_W = 1200
const IMG_H = 2150
const TRAIL: [number, number][] = [[10, 1112], [180, 1100], [330, 1085], [470, 1040], [600, 975], [740, 900], [880, 830], [1000, 760], [1110, 655]]
const MOON: [number, number, number] = [776, 232, 85]

type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number }
type Star = { x: number; y: number; r: number; phase: number; speed: number }

function pointOnTrail(t: number): [number, number] {
  const segments = TRAIL.length - 1
  const position = Math.min(t * segments, segments - 0.0001)
  const index = Math.floor(position)
  const local = position - index
  const [x1, y1] = TRAIL[index]!
  const [x2, y2] = TRAIL[index + 1]!
  return [x1 + (x2 - x1) * local, y1 + (y2 - y1) * local]
}

export default function PhotoScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let scale = 1
    let offsetX = 0
    let offsetY = 0
    let frame = 0
    let particles: Particle[] = []
    const stars: Star[] = Array.from({ length: 70 }, () => ({ x: Math.random() * IMG_W, y: Math.random() * 760, r: Math.random() * 1.4 + 0.5, phase: Math.random() * Math.PI * 2, speed: Math.random() * 1.5 + 0.6 }))

    const toScreen = (x: number, y: number): [number, number] => [offsetX + x * scale, offsetY + y * scale]

    const resize = () => {
      width = canvas.parentElement!.clientWidth
      height = canvas.parentElement!.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      // Igual que object-fit: cover, leyendo el object-position que pone el CSS (cambia en celular)
      const img = canvas.parentElement!.querySelector('img')
      const [px = '50%', py = '42%'] = (img ? getComputedStyle(img).objectPosition : '50% 42%').split(' ')
      scale = Math.max(width / IMG_W, height / IMG_H)
      offsetX = (width - IMG_W * scale) * (parseFloat(px) / 100)
      offsetY = (height - IMG_H * scale) * (parseFloat(py) / 100)
    }

    const spawn = () => {
      const [x, y] = pointOnTrail(Math.random())
      particles.push({ x: x + (Math.random() - 0.5) * 34, y: y + (Math.random() - 0.5) * 22, vx: -0.25 - Math.random() * 0.4, vy: 0.15 + Math.random() * 0.35, life: 0, max: 60 + Math.random() * 90, r: Math.random() * 2.4 + 0.8 })
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)

      // Brillo de la luna que "respira"
      const [mx, my] = toScreen(MOON[0], MOON[1])
      const glow = MOON[2] * scale * (2.2 + Math.sin(time / 1400) * 0.25)
      const gradient = ctx.createRadialGradient(mx, my, MOON[2] * scale * 0.8, mx, my, glow)
      gradient.addColorStop(0, 'rgba(255, 248, 220, 0.28)')
      gradient.addColorStop(1, 'rgba(255, 248, 220, 0)')
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(mx, my, glow, 0, Math.PI * 2)
      ctx.fill()

      // Estrellas que titilan
      for (const star of stars) {
        const alpha = 0.25 + 0.75 * Math.abs(Math.sin(star.phase + (time / 1000) * star.speed))
        const [sx, sy] = toScreen(star.x, star.y)
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
        ctx.beginPath()
        ctx.arc(sx, sy, star.r * Math.max(scale, 0.6), 0, Math.PI * 2)
        ctx.fill()
      }

      // Estela mágica del trineo
      if (!reduced) for (let i = 0; i < 5; i++) spawn()
      particles = particles.filter((particle) => particle.life < particle.max)
      for (const particle of particles) {
        particle.life++
        particle.x += particle.vx
        particle.y += particle.vy
        const fade = Math.sin((particle.life / particle.max) * Math.PI)
        const [px, py] = toScreen(particle.x, particle.y)
        ctx.fillStyle = `rgba(255, 240, 200, ${0.85 * fade})`
        ctx.beginPath()
        ctx.arc(px, py, particle.r * Math.max(scale, 0.55), 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduced) frame = window.requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      window.cancelAnimationFrame(frame)
      if (!document.hidden && !reduced) frame = window.requestAnimationFrame(draw)
    }

    resize()
    if (reduced) {
      for (let i = 0; i < 260; i++) spawn()
      draw(0)
    } else frame = window.requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="photo-scene" aria-hidden="true">
      <div className="photo-scene-motion">
        <img src="/login-bg.webp" srcSet="/login-bg-sm.webp 720w, /login-bg.webp 1200w" sizes="100vw" alt="" fetchPriority="high" decoding="async" />
        <canvas ref={canvasRef} />
      </div>
      <div className="photo-scene-shade" />
    </div>
  )
}
