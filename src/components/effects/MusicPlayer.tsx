import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { EyeOff, GripHorizontal, Maximize2, Minimize2, Music2, X } from 'lucide-react'
import { christmasMusic } from '../../audio/christmasMusic'

const POS_KEY = 'novena-player-pos'
const MIN_KEY = 'novena-player-min'
const HIDE_KEY = 'novena-player-hidden'
type Pos = { x: number; y: number }

const readPos = (): Pos | null => {
  try {
    const value = JSON.parse(localStorage.getItem(POS_KEY) ?? 'null') as Pos | null
    return value && Number.isFinite(value.x) && Number.isFinite(value.y) ? value : null
  } catch {
    return null
  }
}
const save = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Sin almacenamiento disponible.
  }
}

/**
 * Mini reproductor flotante con el video oficial de YouTube.
 * Se arrastra desde la barra superior y se puede minimizar (el video queda pequeño pero visible, como pide YouTube).
 */
export default function MusicPlayer() {
  const [state, setState] = useState(christmasMusic.state)
  const [minimized, setMinimized] = useState(() => {
    try {
      const saved = localStorage.getItem(MIN_KEY)
      // En celular arranca minimizado para no tapar la pantalla.
      return saved === null ? window.innerWidth < 600 : saved === 'true'
    } catch {
      return window.innerWidth < 600
    }
  })
  const [hidden, setHidden] = useState(() => {
    try {
      return localStorage.getItem(HIDE_KEY) === 'true'
    } catch {
      return false
    }
  })
  const [pos, setPos] = useState<Pos | null>(readPos)
  const boxRef = useRef<HTMLElement>(null)
  const drag = useRef<{ dx: number; dy: number } | null>(null)

  useEffect(() => christmasMusic.subscribe(setState), [])

  // Mantener el reproductor dentro de la pantalla si cambia el tamaño de la ventana.
  useEffect(() => {
    const keepInside = () => setPos((current) => (current ? clamp(current, boxRef.current) : current))
    window.addEventListener('resize', keepInside)
    return () => window.removeEventListener('resize', keepInside)
  }, [])

  if (!state.open) return null
  const { track } = state
  const src = `https://www.youtube.com/embed/${track.youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1&loop=1&playlist=${track.youtubeId}`

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest('button')) return
    const rect = boxRef.current!.getBoundingClientRect()
    drag.current = { dx: event.clientX - rect.left, dy: event.clientY - rect.top }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return
    setPos(clamp({ x: event.clientX - drag.current.dx, y: event.clientY - drag.current.dy }, boxRef.current))
  }
  function onPointerUp() {
    if (!drag.current) return
    drag.current = null
    setPos((current) => {
      if (current) save(POS_KEY, current)
      return current
    })
  }
  function setHide(value: boolean) {
    setHidden(value)
    save(HIDE_KEY, value)
  }

  function toggleMin() {
    setMinimized((value) => {
      save(MIN_KEY, !value)
      return !value
    })
  }

  return (
    <aside ref={boxRef} className={`music-player ${minimized ? 'minimized' : ''} ${hidden ? 'docked' : ''}`} style={pos && !hidden ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' } : undefined} aria-label="Reproductor de música">
      {hidden && (
        <button className="music-dock-btn" onClick={() => setHide(false)} aria-label={`Mostrar el reproductor · ${track.title}`} title={`Sonando: ${track.title}. Toca para mostrar`}>
          <span className="eq"><i /><i /><i /></span>
          <Music2 size={14} />
        </button>
      )}
      <div className="music-player-bar" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} title="Arrastra para mover">
        <GripHorizontal size={16} className="grip" />
        <span className="eq"><i /><i /><i /></span>
        <div className="music-player-info">
          <strong>{track.title}</strong>
          <small>{track.artist}</small>
        </div>
        <button onClick={toggleMin} aria-label={minimized ? 'Agrandar' : 'Minimizar'} title={minimized ? 'Agrandar' : 'Minimizar'}>{minimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}</button>
        <button onClick={() => setHide(true)} aria-label="Esconder en la esquina" title="Esconder en la esquina"><EyeOff size={14} /></button>
        <button onClick={() => christmasMusic.stop()} aria-label="Cerrar música"><X size={15} /></button>
      </div>
      <div className="music-player-video">
        <iframe key={track.youtubeId} src={src} title={`${track.artist} - ${track.title}`} allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      </div>
    </aside>
  )
}

function clamp(pos: Pos, box: HTMLElement | null): Pos {
  const width = box?.offsetWidth ?? 300
  const height = box?.offsetHeight ?? 220
  return { x: Math.min(Math.max(8, pos.x), window.innerWidth - width - 8), y: Math.min(Math.max(8, pos.y), window.innerHeight - height - 8) }
}
