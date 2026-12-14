import { useEffect } from 'react'
import { Pause, Play, X } from 'lucide-react'
import type { Track } from '../audio/christmasMusic'
import { christmasMusic } from '../audio/christmasMusic'
import { lyricsFor } from '../data/lyrics'

/** Ventana con la letra del villancico, en letra grande para cantar en familia. */
export default function LyricsSheet({ song, playing, onClose }: { song: Track; playing: boolean; onClose: () => void }) {
  const lyrics = lyricsFor(song.title)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="lyrics-backdrop" onClick={onClose}>
      <div className="lyrics-sheet" role="dialog" aria-modal="true" aria-label={`Letra de ${song.title}`} onClick={(event) => event.stopPropagation()}>
        <header className="lyrics-head">
          <div>
            <p className="kicker">Letra</p>
            <h2 className="display-sm">{song.title}</h2>
          </div>
          <button className="btn btn-gold btn-sm" onClick={() => (playing ? christmasMusic.stop(false) : christmasMusic.play(song))}>
            {playing ? <><Pause size={14} /> Pausar</> : <><Play size={14} /> Cantar con la música</>}
          </button>
          <button className="update-close lyrics-close" onClick={onClose} aria-label="Cerrar letra"><X size={20} /></button>
        </header>
        <div className="lyrics-body">
          {lyrics ? (
            <>
              {lyrics.note && <p className="muted lyrics-note">{lyrics.note}</p>}
              {lyrics.stanzas.map((stanza, index) => (
                <p key={index} className={stanza.chorus ? 'stanza chorus' : 'stanza'}>{stanza.text}</p>
              ))}
            </>
          ) : (
            <p className="muted">Esta canción tiene derechos de autor, así que la letra no está incluida. Puedes cantarla con el video.</p>
          )}
        </div>
      </div>
    </div>
  )
}
