import { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, X } from 'lucide-react'
import { SONG, christmasMusic } from '../../audio/christmasMusic'

/** Mini reproductor flotante con el video oficial de YouTube (siempre visible, como exige YouTube). */
export default function MusicPlayer() {
  const [open, setOpen] = useState(christmasMusic.open)
  const [collapsed, setCollapsed] = useState(false)
  useEffect(() => christmasMusic.subscribe(setOpen), [])

  if (!open) return null
  const src = `https://www.youtube.com/embed/${SONG.youtubeId}?autoplay=1&loop=1&playlist=${SONG.youtubeId}&rel=0&playsinline=1&modestbranding=1`

  return (
    <aside className={`music-player ${collapsed ? 'collapsed' : ''}`} aria-label="Música navideña">
      <div className="music-player-bar">
        <span className="eq"><i /><i /><i /></span>
        <div className="music-player-info">
          <strong>{SONG.title}</strong>
          <small>{SONG.artist}</small>
        </div>
        <button onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? 'Mostrar video' : 'Minimizar'}>{collapsed ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</button>
        <button onClick={() => christmasMusic.stop()} aria-label="Cerrar música"><X size={16} /></button>
      </div>
      <div className="music-player-video">
        <iframe src={src} title={`${SONG.artist} - ${SONG.title}`} allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      </div>
    </aside>
  )
}
